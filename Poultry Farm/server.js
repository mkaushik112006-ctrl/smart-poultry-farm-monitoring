// AvianPulse IoT - Development & Hardware Ingestion Server with ESP32 Reverse Proxy
// Zero external dependencies required - uses native Node.js standard library
// Bridges browser dashboard with physical ESP32 at http://10.173.146.135/data bypassing browser CORS

import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { generateChatResponse, getAiStatus, loadEnvFile } from './src/services/geminiBackend.js';

loadEnvFile();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

// Default ESP32 Hardware Address
let esp32TargetUrl = process.env.ESP32_URL || 'http://10.173.146.135/data';

// In-memory hardware buffer and state
let hardwareState = {
  temperature: null,
  humidity: null,
  distance: null,
  status: "INITIALIZING",
  deviceConnected: false,
  mode: "live",
  lastUpdated: null,
  nodeId: "ESP32-DEV-SHED04-V1",
  ipAddress: "10.173.146.135",
  packetsReceived: 0,
  lastError: null,
  latencyMs: null
};

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/xml',
  '.ico': 'image/x-icon',
  '.csv': 'text/csv; charset=utf-8'
};

// Helper: Fetch live data from physical ESP32
function queryEsp32(targetUrl, timeoutMs = 3000) {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();
    let normalized = targetUrl.trim();
    if (!normalized.startsWith('http://') && !normalized.startsWith('https://')) {
      normalized = `http://${normalized}`;
    }
    if (normalized.endsWith('/')) {
      normalized = `${normalized}data`;
    } else if (!normalized.endsWith('/data')) {
      normalized = `${normalized}/data`;
    }

    let parsedUrl;
    try {
      parsedUrl = new URL(normalized);
    } catch (e) {
      return reject(new Error(`Invalid ESP32 URL: ${targetUrl}`));
    }

    const req = http.get({
      hostname: parsedUrl.hostname,
      port: parsedUrl.port || 80,
      path: parsedUrl.pathname + parsedUrl.search,
      timeout: timeoutMs,
      headers: {
        'Accept': 'application/json, text/plain, */*',
        'User-Agent': 'AvianPulse-IoT-Proxy/1.0'
      }
    }, (res) => {
      let rawData = '';
      res.on('data', chunk => rawData += chunk);
      res.on('end', () => {
        const latencyMs = Date.now() - startTime;
        if (res.statusCode < 200 || res.statusCode >= 300) {
          return reject(new Error(`ESP32 HTTP ${res.statusCode}: ${rawData.slice(0, 100)}`));
        }

        try {
          const json = JSON.parse(rawData);
          resolve({ data: json, latencyMs, raw: rawData, status: res.statusCode, targetUrl: normalized });
        } catch (err) {
          reject(new Error(`Non-JSON response from ESP32: ${rawData.slice(0, 100)}`));
        }
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    req.on('timeout', () => {
      req.destroy();
      reject(new Error(`ESP32 connection timed out after ${timeoutMs}ms`));
    });
  });
}

// Background poller to keep cache fresh in server (2500ms cadence)
let isPollerBusy = false;
setInterval(async () => {
  if (isPollerBusy) return;
  isPollerBusy = true;
  try {
    const result = await queryEsp32(esp32TargetUrl, 2000);
    hardwareState = {
      ...hardwareState,
      temperature: result.data.temperature !== undefined ? result.data.temperature : null,
      humidity: result.data.humidity !== undefined ? result.data.humidity : null,
      distance: (result.data.distance !== undefined && result.data.distance !== null && result.data.distance >= 0) ? result.data.distance : null,
      status: result.data.status || "NORMAL",
      deviceConnected: true,
      mode: "live",
      lastUpdated: new Date().toISOString(),
      packetsReceived: hardwareState.packetsReceived + 1,
      latencyMs: result.latencyMs,
      lastError: null
    };
  } catch (err) {
    // Only mark disconnected if persistent
    if (hardwareState.deviceConnected && hardwareState.lastUpdated) {
      const ageMs = Date.now() - new Date(hardwareState.lastUpdated).getTime();
      if (ageMs > 6000) {
        hardwareState.deviceConnected = false;
        hardwareState.lastError = err.message;
      }
    }
  } finally {
    isPollerBusy = false;
  }
}, 2500);

const server = http.createServer(async (req, res) => {
  // Global CORS Headers so browser dashboard can access proxy seamlessly
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = decodeURIComponent(url.pathname);

  // 1. ESP32 Proxy Endpoint: /api/esp32/proxy?target=http://10.173.146.135/data
  if (pathname === '/api/esp32/proxy' || pathname === '/api/esp32/telemetry') {
    const target = url.searchParams.get('target') || esp32TargetUrl;
    try {
      const result = await queryEsp32(target, 2000);
      
      // Update hardware cache
      hardwareState = {
        ...hardwareState,
        temperature: result.data.temperature !== undefined ? result.data.temperature : null,
        humidity: result.data.humidity !== undefined ? result.data.humidity : null,
        distance: (result.data.distance !== undefined && result.data.distance !== null && result.data.distance >= 0) ? result.data.distance : null,
        status: result.data.status || "NORMAL",
        deviceConnected: true,
        mode: "live",
        lastUpdated: new Date().toISOString(),
        packetsReceived: hardwareState.packetsReceived + 1,
        latencyMs: result.latencyMs,
        lastError: null
      };

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        ...result.data,
        _proxy: {
          success: true,
          ok: true,
          latencyMs: result.latencyMs,
          targetUrl: result.targetUrl || target,
          timestamp: hardwareState.lastUpdated
        }
      }));
    } catch (err) {
      // If live query failed but we have fresh cached data from background poller (< 5s), return it
      if (hardwareState.deviceConnected && hardwareState.temperature !== null) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          temperature: hardwareState.temperature,
          humidity: hardwareState.humidity,
          distance: hardwareState.distance,
          status: hardwareState.status,
          deviceConnected: true,
          _proxy: {
            cached: true,
            ok: true,
            latencyMs: hardwareState.latencyMs,
            targetUrl: target,
            timestamp: hardwareState.lastUpdated
          }
        }));
        return;
      }

      hardwareState.deviceConnected = false;
      hardwareState.lastError = err.message;

      res.writeHead(502, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        error: "ESP32 Unreachable",
        message: err.message,
        targetUrl: target,
        status: "DISCONNECTED",
        lastCached: hardwareState.lastUpdated,
        temperature: null,
        humidity: null,
        distance: null
      }));
    }
    return;
  }

  // 2. ESP32 Ping Endpoint: /api/esp32/ping?host=10.173.146.135
  if (pathname === '/api/esp32/ping') {
    const rawTarget = url.searchParams.get('target') || url.searchParams.get('host') || '10.173.146.135';
    try {
      const result = await queryEsp32(rawTarget, 2000);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        ok: true,
        success: true,
        status: 200,
        host: rawTarget,
        latencyMs: result.latencyMs,
        sample: result.data
      }));
    } catch (err) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        ok: false,
        success: false,
        status: 502,
        host: rawTarget,
        error: err.message
      }));
    }
    return;
  }

  // 3. Status Endpoint: /api/esp32/status
  if (pathname === '/api/esp32/status') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: hardwareState.deviceConnected ? "ONLINE" : (hardwareState.lastUpdated ? "STALE" : "DISCONNECTED"),
      connected: hardwareState.deviceConnected,
      mode: hardwareState.mode,
      nodeId: hardwareState.nodeId,
      ip: hardwareState.ipAddress,
      targetUrl: esp32TargetUrl,
      lastPacket: hardwareState.lastUpdated,
      totalPackets: hardwareState.packetsReceived,
      latencyMs: hardwareState.latencyMs,
      lastError: hardwareState.lastError
    }));
    return;
  }

  // 4. Fallback Mock / Ingest Endpoint: /api/telemetry
  if (pathname === '/api/telemetry') {
    if (req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(hardwareState));
      return;
    } else if (req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', () => {
        try {
          const payload = JSON.parse(body);
          hardwareState = {
            ...hardwareState,
            ...payload,
            deviceConnected: true,
            mode: "live",
            lastUpdated: new Date().toISOString(),
            packetsReceived: hardwareState.packetsReceived + 1
          };
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true, message: "Telemetry ingested from ESP32", state: hardwareState }));
        } catch (e) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: "Invalid JSON payload", details: e.message }));
        }
      });
      return;
    }
  }

  // 5. AI Assistant Chat Endpoint: POST /api/ai/chat
  if (pathname === '/api/ai/chat') {
    if (req.method !== 'POST') {
      res.writeHead(405, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Method Not Allowed', message: 'Use POST for /api/ai/chat' }));
      return;
    }

    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', async () => {
      try {
        const payload = JSON.parse(body || '{}');
        const userMessage = payload.message || '';
        const history = payload.history || [];
        const sensorData = payload.sensorData || (hardwareState.deviceConnected ? hardwareState : null);

        if (!userMessage || typeof userMessage !== 'string' || !userMessage.trim()) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: 'BAD_REQUEST', message: 'Message content cannot be empty.' }));
          return;
        }

        const aiResult = await generateChatResponse({
          message: userMessage,
          history,
          sensorData
        });

        const statusCode = aiResult.success ? 200 : (aiResult.error === 'MISSING_API_KEY' ? 400 : 500);
        res.writeHead(statusCode, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(aiResult));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: false,
          error: 'INTERNAL_ERROR',
          message: `Internal server error handling AI chat: ${err.message}`
        }));
      }
    });
    return;
  }

  // 6. AI Status & Configuration Check: GET /api/ai/status
  if (pathname === '/api/ai/status') {
    const status = getAiStatus();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(status));
    return;
  }

  // 7. Static File Serving
  let filePath = path.join(__dirname, pathname === '/' ? 'index.html' : pathname);
  
  // Prevent directory traversal attacks
  const normalizedPath = path.normalize(filePath);
  if (!normalizedPath.startsWith(path.normalize(__dirname))) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('403 Forbidden');
    return;
  }

  fs.stat(normalizedPath, (err, stats) => {
    if (err || !stats.isFile()) {
      filePath = path.join(__dirname, 'index.html');
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (readErr, content) => {
      if (readErr) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end(`500 Internal Server Error: ${readErr.message}`);
        return;
      }
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    });
  });
});

server.listen(PORT, HOST, () => {
  const aiStatus = getAiStatus();
  console.log(`=======================================================`);
  console.log(` AvianPulse IoT - Precision Avian Agritech Dashboard`);
  console.log(` Running at: http://localhost:${PORT}`);
  console.log(` Network access: http://127.0.0.1:${PORT}`);
  console.log(` ESP32 Target: ${esp32TargetUrl}`);
  console.log(` ESP32 Proxy API: http://localhost:${PORT}/api/esp32/proxy`);
  console.log(` Poultry AI Engine: ${aiStatus.model} (${aiStatus.configured ? 'READY - Key Loaded' : 'KEY NEEDED in .env'})`);
  console.log(` AI Chat Endpoint: http://localhost:${PORT}/api/ai/chat`);
  console.log(`=======================================================`);
});
