// AvianPulse IoT - Core Sensor Telemetry Service with ESP32 Live Integration
// Bridges physical ESP32 at http://10.173.146.135/data with the AvianPulse Dashboard
// Handles Live, Connecting, Disconnected, Stale data, and Sensor Error states

import { INITIAL_SENSOR_DATA, INITIAL_BUFFER_PACKETS, INITIAL_UART_LOGS } from '../data/demoData.js';
import { appConfig } from '../data/config.js';

class SensorService {
  constructor() {
    this.config = appConfig.get();
    const isLive = (this.config.mode || 'live') === 'live';
    this.data = {
      ...INITIAL_SENSOR_DATA,
      ipAddress: this.config.esp32Host || '10.173.146.135',
      mode: this.config.mode || 'live',
      deviceConnected: false,
      connectionState: isLive ? 'connecting' : 'demo',
      isNoEcho: false,
      lastPacketTime: null,
      lastSuccessfulTime: null,
      latencyMs: null,
      lastError: null,
      status: isLive ? "CONNECTING..." : "NORMAL",
      // Live ESP32 readings (never initialized with fake data in live mode)
      temperature: isLive ? null : INITIAL_SENSOR_DATA.temperature,
      humidity: isLive ? null : INITIAL_SENSOR_DATA.humidity,
      distance: isLive ? null : 28.5,
      // Ultrasonic Hardware Detection & Alert States
      distanceStatus: isLive ? "CONNECTING..." : "SAFE",
      distanceAlertMessage: isLive ? "Connecting to ESP32..." : "Safe Distance",
      distanceIndicator: isLive ? "yellow" : "blue",
      distanceFormatted: isLive ? "-- cm" : "28.5 cm",
      buzzerON: false,
      chickenDetected: false,
      chickenTooClose: false,
      distanceSensorOK: isLive ? null : true,
      sensorOK: isLive ? null : true,
      lastUpdatedMs: null,
      isCorsBlocked: false,
      // Backward compatibility variables
      waterDistanceCm: isLive ? null : 28.5,
      waterPercentage: isLive ? null : 76,
      waterLiters: isLive ? null : 380
    };

    this.packetBuffer = isLive ? [] : [...INITIAL_BUFFER_PACKETS];
    this.telemetryHistory = []; // Buffer of points for real-time telemetry graphs
    this.uartLogs = [...INITIAL_UART_LOGS];
    this.subscribers = new Set();
    this.pollingTimer = null;
    this.staleWatchdogTimer = null;
    this.isPaused = false;
    this.isFetching = false; // Guard against overlapping API requests
    this.activeFaultState = 'normal';
    this.consecutiveErrors = 0;

    // Start lifecycle according to configured mode
    this.initLifecycle();
  }

  initLifecycle() {
    // Watchdog to check for stale data and disconnects
    if (this.staleWatchdogTimer) clearInterval(this.staleWatchdogTimer);
    this.staleWatchdogTimer = setInterval(() => this.checkDataFreshness(), 1000);

    if (this.data.mode === 'live') {
      this.startLivePolling();
    } else {
      this.startSimulation();
    }
  }

  subscribe(callback) {
    this.subscribers.add(callback);
    callback(this.getState());
    return () => this.subscribers.delete(callback);
  }

  notify() {
    const state = this.getState();
    this.subscribers.forEach(cb => {
      try {
        cb(state);
      } catch (err) {
        console.error('Sensor subscriber error:', err);
      }
    });
  }

  getState() {
    return {
      sensor: { ...this.data },
      packetBuffer: [...this.packetBuffer],
      telemetryHistory: [...this.telemetryHistory],
      uartLogs: [...this.uartLogs],
      isPaused: this.isPaused,
      pollingRateMs: this.config.pollingIntervalMs,
      activeFaultState: this.activeFaultState,
      connectionState: this.data.connectionState
    };
  }

  getLatestTelemetry() {
    return { ...this.data };
  }

  getHardwareState() {
    return {
      mode: this.data.mode,
      connectionState: this.data.connectionState,
      deviceConnected: this.data.deviceConnected,
      nodeId: this.data.nodeId,
      lastUpdated: this.data.lastUpdated,
      lastSuccessfulTime: this.data.lastSuccessfulTime,
      ipAddress: this.config.esp32Host,
      packetsReceived: this.data.packetsReceived || 0,
      latencyMs: this.data.latencyMs,
      status: this.data.status,
      distanceStatus: this.data.distanceStatus,
      buzzerON: this.data.buzzerON,
      isCorsBlocked: this.data.isCorsBlocked
    };
  }

  getPacketBuffer() {
    return [...this.packetBuffer];
  }

  getTelemetryHistory() {
    return [...this.telemetryHistory];
  }

  getUartLogs() {
    return [...this.uartLogs];
  }

  // Exact Hardware Rule Evaluation for HC-SR04 Proximity
  evaluateDistance(dist, distanceSensorOK = true) {
    if (dist === null || dist === undefined || isNaN(dist) || dist < 0 || distanceSensorOK === false) {
      return {
        status: 'SENSOR ERROR',
        message: 'Distance Sensor Error',
        indicator: 'yellow',
        buzzerON: false,
        formatted: '-- cm',
        isError: true,
        numeric: null
      };
    }
    const val = +Number(dist).toFixed(1);
    if (val < 7.0) {
      return {
        status: 'CRITICAL',
        message: 'Object Too Close!',
        indicator: 'red',
        buzzerON: true,
        formatted: `${val.toFixed(1)} cm`,
        isError: false,
        numeric: val
      };
    } else if (val <= 15.0) {
      return {
        status: 'WARNING',
        message: 'Object Detected - Warning Zone',
        indicator: 'yellow',
        buzzerON: false,
        formatted: `${val.toFixed(1)} cm`,
        isError: false,
        numeric: val
      };
    } else {
      return {
        status: 'SAFE',
        message: 'Safe Distance',
        indicator: 'blue',
        buzzerON: false,
        formatted: `${val.toFixed(1)} cm`,
        isError: false,
        numeric: val
      };
    }
  }

  // =========================================================================
  // LIVE ESP32 HARDWARE POLLING (Default 2500ms Cadence)
  // =========================================================================
  startLivePolling() {
    if (this.pollingTimer) clearInterval(this.pollingTimer);
    this.data.mode = 'live';
    this.data.connectionState = this.data.deviceConnected ? 'live' : 'connecting';
    this.appendUartLog(`[SYS] Initializing Live ESP32 Hardware link (${this.config.esp32Host}). Polling cadence: ${this.config.pollingIntervalMs}ms.`);
    
    // Immediate initial poll
    this.fetchLiveTelemetry();

    this.pollingTimer = setInterval(() => {
      if (!this.isPaused && this.data.mode === 'live') {
        this.fetchLiveTelemetry();
      }
    }, this.config.pollingIntervalMs || 2500);
  }

  getProxyUrl(targetUrl) {
    const isPort3000 = typeof window !== 'undefined' && window.location && window.location.port === '3000';
    const baseUrl = isPort3000 ? '/api/esp32/proxy' : 'http://localhost:3000/api/esp32/proxy';
    return `${baseUrl}?target=${encodeURIComponent(targetUrl)}`;
  }

  async fetchLiveTelemetry() {
    // 1. Prevent concurrent overlapping requests
    if (this.isFetching) {
      return;
    }
    this.isFetching = true;

    const startTime = Date.now();
    const cleanHost = (this.config.esp32Host || '10.173.146.135').replace(/^https?:\/\//i, '').replace(/\/.*$/, '').replace(/:80$/, '').trim();
    
    // Simple GET with query-string cache-buster avoids browser caching WITHOUT custom headers
    // Custom headers trigger an unwanted CORS preflight OPTIONS request on ESP32!
    const directUrl = `http://${cleanHost}/data?_t=${Date.now()}`;
    const proxyUrl = this.getProxyUrl(`http://${cleanHost}/data`);

    let response = null;
    let usedTransport = 'direct';
    let lastError = null;

    try {
      // 1. Try Direct Fetch first (Simple GET: no custom headers, no preflight)
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), Math.min(2500, Math.max(1800, this.config.pollingIntervalMs - 100)));
        response = await fetch(directUrl, {
          method: 'GET',
          cache: 'no-store',
          mode: 'cors',
          signal: controller.signal
        });
        clearTimeout(timeoutId);
        usedTransport = 'direct';
      } catch (directErr) {
        lastError = directErr;
        // 2. Fallback to Local Node.js Proxy if direct fetch blocked (CORS / network error)
        try {
          const controller2 = new AbortController();
          const timeoutId2 = setTimeout(() => controller2.abort(), 2000);
          response = await fetch(proxyUrl, {
            method: 'GET',
            cache: 'no-store',
            signal: controller2.signal
          });
          clearTimeout(timeoutId2);
          if (response && response.ok) {
            usedTransport = 'proxy';
          }
        } catch (proxyErr) {
          // Both paths failed
        }
      }

      if (!response || !response.ok) {
        throw lastError || new Error(`HTTP ${response ? response.status : 'No Response'}`);
      }

      const payload = await response.json();
      const latencyMs = Date.now() - startTime;

      // Ingest genuine ESP32 payload
      this.ingestLivePayload(payload, latencyMs, usedTransport);
    } catch (err) {
      this.handleConnectionFailure(err);
    } finally {
      this.isFetching = false;
    }
  }

  ingestLivePayload(d, latencyMs, usedTransport = 'direct') {
    this.consecutiveErrors = 0;
    const now = new Date();
    const timeFormatted = now.toLocaleTimeString();

    this.data.lastPacketTime = Date.now();
    this.data.lastSuccessfulTime = timeFormatted;
    this.data.lastUpdated = now.toISOString();
    this.data.deviceConnected = true;
    this.data.latencyMs = latencyMs;
    this.data.transportUsed = usedTransport;
    this.data.lastError = null;
    this.data.isCorsBlocked = false;
    this.data.packetsReceived = (this.data.packetsReceived || 0) + 1;

    // 1. Temperature (°C) from DHT22
    if (d.temperature !== null && typeof d.temperature === 'number' && !isNaN(d.temperature)) {
      this.data.temperature = +(d.temperature + (this.config.tempOffset || 0)).toFixed(1);
    } else {
      this.data.temperature = null;
    }

    // 2. Humidity (% RH) from DHT22
    if (d.humidity !== null && typeof d.humidity === 'number' && !isNaN(d.humidity)) {
      this.data.humidity = +(d.humidity + (this.config.humidityOffset || 0)).toFixed(1);
    } else {
      this.data.humidity = null;
    }

    // 3. Ultrasonic Distance & Hardware Alert Logic
    const distanceSensorOK = typeof d.distanceSensorOK === 'boolean' 
      ? d.distanceSensorOK 
      : (d.distance !== null && d.distance !== undefined && !isNaN(d.distance) && d.distance >= 0);

    const distEval = this.evaluateDistance(d.distance, distanceSensorOK);

    this.data.distance = distEval.numeric;
    this.data.distanceFormatted = distEval.formatted;
    this.data.distanceStatus = d.distanceStatus || distEval.status;
    this.data.distanceAlertMessage = distEval.message;
    this.data.distanceIndicator = distEval.indicator;
    this.data.buzzerON = typeof d.buzzerON === 'boolean' ? d.buzzerON : distEval.buzzerON;
    this.data.chickenDetected = typeof d.chickenDetected === 'boolean' ? d.chickenDetected : (distEval.numeric !== null && distEval.numeric <= 15.0);
    this.data.chickenTooClose = typeof d.chickenTooClose === 'boolean' ? d.chickenTooClose : (distEval.numeric !== null && distEval.numeric < 7.0);
    this.data.distanceSensorOK = distanceSensorOK;
    this.data.sensorOK = typeof d.sensorOK === 'boolean' ? d.sensorOK : (this.data.temperature !== null && this.data.humidity !== null && !distEval.isError);
    this.data.lastUpdatedMs = typeof d.lastUpdatedMs === 'number' ? d.lastUpdatedMs : Date.now();

    // Backward compatibility variables
    this.data.waterDistanceCm = this.data.distance;
    this.data.isNoEcho = distEval.isError;
    const tankHeight = this.config.waterTankHeightCm || 120;
    this.data.waterPercentage = this.data.distance !== null 
      ? Math.round(Math.max(0, Math.min(100, ((tankHeight - this.data.distance) / tankHeight) * 100))) 
      : null;
    this.data.waterLiters = this.data.waterPercentage !== null 
      ? Math.round((this.data.waterPercentage / 100) * (this.data.waterMaxLiters || 500)) 
      : null;

    // 4. Connection State Machine:
    // If device responds with valid JSON, it is reachable!
    // But if any sensor reports an error, state is 'sensor-error'
    if (!this.data.sensorOK || distEval.isError || this.data.temperature === null || this.data.humidity === null) {
      this.data.connectionState = 'sensor-error';
      this.data.status = distEval.isError ? 'SENSOR ERROR' : (d.status || 'WARNING');
    } else {
      this.data.connectionState = 'live';
      this.data.status = d.status || (this.data.buzzerON ? 'CRITICAL' : (this.data.distanceStatus === 'WARNING' ? 'WARNING' : 'NORMAL'));
    }

    // 5. Append to Telemetry History for Real-Time Graphs
    if (this.data.temperature !== null || this.data.humidity !== null || this.data.distance !== null) {
      this.telemetryHistory.push({
        time: now,
        timeLabel: timeFormatted,
        temp: this.data.temperature,
        humidity: this.data.humidity,
        distance: this.data.distance,
        status: this.data.status,
        distanceStatus: this.data.distanceStatus,
        buzzerON: this.data.buzzerON
      });
      if (this.telemetryHistory.length > 50) {
        this.telemetryHistory.shift();
      }
    }

    // 6. Record in Packet History
    const timeStr = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');
    const newPacket = {
      id: `#PKT-ESP-${this.data.packetsReceived}`,
      time: timeStr,
      temp: this.data.temperature !== null ? `${this.data.temperature} °C` : '--',
      humidity: this.data.humidity !== null ? `${this.data.humidity} %` : '--',
      echoCm: distEval.formatted,
      buzzer: this.data.buzzerON ? 'ON' : 'OFF',
      crc: '0x' + Math.floor(Math.random() * 65535).toString(16).toUpperCase().padStart(4, '0'),
      status: this.data.distanceStatus
    };

    this.packetBuffer.unshift(newPacket);
    if (this.packetBuffer.length > 12) this.packetBuffer.pop();

    // 7. Virtual Serial Log
    this.appendUartLog(`[LIVE-ESP32/${usedTransport.toUpperCase()}] T: ${this.data.temperature ?? '--'}°C | RH: ${this.data.humidity ?? '--'}% | Dist: ${distEval.formatted} | Buzzer: ${this.data.buzzerON ? 'ON' : 'OFF'} (${latencyMs}ms)`);

    this.notify();
  }

  handleConnectionFailure(err) {
    this.consecutiveErrors++;
    this.data.lastError = err.message || 'ESP32 Connection Error';

    // Immediate disconnection display
    this.data.deviceConnected = false;
    this.data.connectionState = 'disconnected';
    this.data.status = 'DISCONNECTED';
    this.data.distanceStatus = 'DISCONNECTED';
    this.data.distanceAlertMessage = 'ESP32 Connection Lost';
    this.data.buzzerON = false;

    // Detect if browser CORS or Network Isolation blocked direct fetch
    const isCors = err.name === 'TypeError' && (err.message === 'Failed to fetch' || err.message === 'Load failed' || err.message.includes('NetworkError'));
    this.data.isCorsBlocked = isCors;

    this.appendUartLog(`<span class="text-[#ff8ba7] font-bold">[ESP32 DISCONNECTED]</span> ${err.message}. Retrying automatically every ${this.config.pollingIntervalMs}ms...`);
    this.notify();
  }

  checkDataFreshness() {
    if (this.data.mode !== 'live' || !this.data.lastPacketTime) return;

    const ageMs = Date.now() - this.data.lastPacketTime;

    if (ageMs > (this.config.disconnectThresholdMs || 9000)) {
      if (this.data.connectionState !== 'disconnected') {
        this.data.connectionState = 'disconnected';
        this.data.deviceConnected = false;
        this.data.status = 'DISCONNECTED';
        this.data.distanceStatus = 'DISCONNECTED';
        this.data.distanceAlertMessage = 'ESP32 Connection Lost';
        this.data.buzzerON = false;
        this.appendUartLog(`<span class="text-[#d93845] font-bold">[WATCHDOG]</span> No telemetry received for ${Math.round(ageMs/1000)}s. Device marked DISCONNECTED.`);
        this.notify();
      }
    }
  }

  // =========================================================================
  // STANDALONE CONNECTION TEST (For Settings & Connect Buttons)
  // =========================================================================
  async testConnection(host = this.config.esp32Host) {
    const cleanHost = (host || '10.173.146.135').replace(/^https?:\/\//i, '').replace(/\/.*$/, '').replace(/:80$/, '').trim();
    const testUrl = `http://${cleanHost}/data?_t=${Date.now()}`;
    const startTime = Date.now();
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);
      const res = await fetch(testUrl, {
        method: 'GET',
        cache: 'no-store',
        mode: 'cors',
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      const latencyMs = Date.now() - startTime;
      if (!res.ok) {
        return { ok: false, status: res.status, error: `HTTP ${res.status}` };
      }
      const json = await res.json();
      return { ok: true, status: 200, latencyMs, data: json, host: cleanHost };
    } catch (err) {
      const latencyMs = Date.now() - startTime;
      const isCors = err.name === 'TypeError' && (err.message === 'Failed to fetch' || err.message.includes('NetworkError'));
      return { ok: false, status: 0, latencyMs, error: err.message, isCors, host: cleanHost };
    }
  }

  // =========================================================================
  // DEMO SIMULATION LOOP
  // =========================================================================
  startSimulation() {
    if (this.pollingTimer) clearInterval(this.pollingTimer);
    this.data.mode = 'demo';
    this.data.connectionState = 'demo';
    this.data.deviceConnected = true;
    this.data.status = 'SIMULATED';
    this.data.distanceStatus = 'SAFE';
    this.data.distanceAlertMessage = 'Safe Distance (Demo Mode)';
    this.data.distanceIndicator = 'blue';
    this.appendUartLog(`[SYS] Demo Emulation loop active. Generating synthetic Brownian drift for clinics evaluation.`);

    this.pollingTimer = setInterval(() => {
      if (!this.isPaused && this.data.mode === 'demo' && this.activeFaultState === 'normal') {
        this.stepSimulation();
      }
    }, this.config.pollingIntervalMs || 2500);
  }

  stepSimulation() {
    const tempDelta = (Math.random() * 0.2 - 0.1);
    const humidDelta = (Math.random() * 0.4 - 0.2);

    const newTemp = Math.max(27.0, Math.min(32.5, +(this.data.temperature + tempDelta).toFixed(1)));
    const newHumid = Math.max(50.0, Math.min(72.0, +(this.data.humidity + humidDelta).toFixed(1)));
    const newDist = 22.4;

    this.data.temperature = newTemp;
    this.data.humidity = newHumid;
    this.data.distance = newDist;
    this.data.distanceFormatted = `${newDist} cm`;
    this.data.distanceStatus = "SAFE";
    this.data.distanceAlertMessage = "Safe Distance";
    this.data.distanceIndicator = "blue";
    this.data.buzzerON = false;
    this.data.waterDistanceCm = newDist;
    this.data.isNoEcho = false;
    this.data.waterPercentage = 76;
    this.data.waterLiters = 380;
    this.data.status = "NORMAL (DEMO)";
    this.data.lastUpdated = new Date().toISOString();
    this.data.lastSuccessfulTime = new Date().toLocaleTimeString();

    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');
    const newPacket = {
      id: '#PKT-DEMO-' + (84920 + Math.floor(Math.random() * 1000)),
      time: timeStr,
      temp: `${newTemp} °C`,
      humidity: `${newHumid} %`,
      echoCm: `${newDist} cm`,
      buzzer: 'OFF',
      crc: '0x' + Math.floor(Math.random() * 65535).toString(16).toUpperCase().padStart(4, '0'),
      status: "SAFE"
    };

    this.packetBuffer.unshift(newPacket);
    if (this.packetBuffer.length > 8) this.packetBuffer.pop();

    this.telemetryHistory.push({
      time: now,
      timeLabel: now.toLocaleTimeString(),
      temp: newTemp,
      humidity: newHumid,
      distance: newDist,
      status: "NORMAL (DEMO)",
      distanceStatus: "SAFE",
      buzzerON: false
    });
    if (this.telemetryHistory.length > 50) this.telemetryHistory.shift();

    this.appendUartLog(`[DEMO-CORE]: T: ${newTemp}°C, H: ${newHumid}%, Dist: ${newDist}cm (Simulated Loop)`);
    this.notify();
  }

  // Mode & Configuration Controls
  setMode(mode) {
    if (mode === 'live') {
      appConfig.update({ mode: 'live' });
      this.config.mode = 'live';
      this.startLivePolling();
    } else {
      appConfig.update({ mode: 'demo' });
      this.config.mode = 'demo';
      this.startSimulation();
    }
    this.notify();
  }

  setPollingRate(rateMs) {
    this.config.pollingIntervalMs = rateMs;
    appConfig.update({ pollingIntervalMs: rateMs });
    if (this.data.mode === 'live') {
      this.startLivePolling();
    } else {
      this.startSimulation();
    }
    this.appendUartLog(`[SYS-CFG] Telemetry polling interval set to ${rateMs}ms.`);
    this.notify();
  }

  setEsp32Host(host) {
    const cleanHost = appConfig.setEsp32Host(host);
    this.config.esp32Host = cleanHost;
    this.data.ipAddress = cleanHost;
    this.data.connectionState = 'connecting';
    this.data.status = 'CONNECTING...';
    this.data.distanceAlertMessage = `Connecting to ESP32 (${cleanHost})...`;
    this.appendUartLog(`[SYS-CFG] ESP32 Device Host updated to: ${cleanHost}`);
    if (this.data.mode === 'live') {
      this.fetchLiveTelemetry();
    }
    this.notify();
    return cleanHost;
  }

  setHost(host) {
    return this.setEsp32Host(host);
  }

  setTransport(transport) {
    this.config.transport = transport;
    appConfig.update({ transport });
    this.appendUartLog(`[SYS-CFG] Transport mode updated to: ${transport.toUpperCase()}`);
    if (this.data.mode === 'live') {
      this.fetchLiveTelemetry();
    }
  }

  syncNow() {
    if (this.data.mode === 'live') {
      return this.fetchLiveTelemetry();
    } else {
      this.stepSimulation();
    }
  }

  togglePause() {
    this.isPaused = !this.isPaused;
    this.appendUartLog(`[STREAM] Telemetry buffer streaming ${this.isPaused ? 'PAUSED' : 'RESUMED'}.`);
    this.notify();
    return this.isPaused;
  }

  injectSpike(spikeTemp = 1.8, spikeHumid = 4.2) {
    if (this.data.mode === 'live') {
      this.appendUartLog(`<span class="text-[#ff8ba7]">[WARN]</span> Cannot inject artificial spike while in LIVE ESP32 hardware mode. Switch to DEMO mode first.`);
      return;
    }
    this.data.temperature = +(this.data.temperature + spikeTemp).toFixed(1);
    this.data.humidity = +(this.data.humidity + spikeHumid).toFixed(1);
    this.notify();
  }

  appendUartLog(message) {
    const now = new Date();
    const timeStr = '[' + now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0') + ']';
    this.uartLogs.push(`${timeStr} ${message}`);
    if (this.uartLogs.length > 60) this.uartLogs.shift();
  }

  clearUartLogs() {
    this.uartLogs = ['[Console log buffer cleared. Waiting for serial telemetry frame...]'];
    this.notify();
  }
}

export const sensorService = new SensorService();
