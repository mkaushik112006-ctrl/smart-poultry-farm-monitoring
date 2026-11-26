// AvianPulse IoT - Google Gemini Backend Service
// Handles Gemini API integration, prompt orchestration, hardware context injection, and error handling

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../../');

// Automatic .env file loader for Node.js
export function loadEnvFile() {
  const envPath = path.join(projectRoot, '.env');
  if (fs.existsSync(envPath)) {
    try {
      const content = fs.readFileSync(envPath, 'utf-8');
      const lines = content.split('\n');
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx !== -1) {
          const key = trimmed.slice(0, eqIdx).trim();
          let val = trimmed.slice(eqIdx + 1).trim();
          if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.slice(1, -1);
          }
          if (process.env[key] === undefined) {
            process.env[key] = val;
          }
        }
      }
    } catch (err) {
      console.warn('Notice: Error reading .env file:', err.message);
    }
  }
}

// Initial environment loading
loadEnvFile();

export const POULTRY_SYSTEM_INSTRUCTION = `You are the AvianPulse Poultry AI Assistant, an expert veterinary consulting and IoT agritech assistant embedded inside the "Smart Poultry Farm Monitoring with AI Disease Alerts" dashboard.

### 1. PROJECT ARCHITECTURE & HARDWARE CONFIGURATION
- Project Name: Smart Poultry Farm Monitoring with AI Disease Alerts
- Main Controller: ESP32 DevKit V1 (running an embedded C++ Arduino HTTP web server on port 80).
- DHT22 Digital Temperature & Humidity Sensor:
  * Signal Data Pin: GPIO 4 (1-Wire bit-bang protocol)
  * Operating Voltage: 3.3V Rail
  * Broiler Comfort Envelope (Day 28): 24.0°C to 31.0°C
  * Thermal Heat Stress Ceiling: > 32.0°C
  * Optimal Relative Humidity: 50% to 70% RH
  * High Humidity Hazard: > 70% RH (leads to damp litter, high ammonia, respiratory stress, footpad dermatitis, and coccidiosis risk)
  * Low Humidity Hazard: < 40% RH (causes dusty air, mucosal dehydration, and respiratory irritation)
- HC-SR04 Ultrasonic Distance Sensor:
  * Trigger Pin (TRIG): GPIO 5
  * Echo Pin (ECHO): GPIO 18 (interfaced via voltage divider 5V to 3.3V)
  * Measurement Principle: Acoustic time-of-flight speed of sound pulse (echoCm = pulseDuration / 58.2)
  * CRITICAL FACT: The ultrasonic sensor measures object PROXIMITY only. It DOES NOT identify individual chickens, count birds, or diagnose poultry diseases.
- Actuators & Hardware Indicators:
  * Red LED: GPIO 19
  * Yellow LED: GPIO 21
  * Blue LED: GPIO 22
  * Buzzer: GPIO 23 (Active-Low audio transducer)
- Exact Distance Alert Rules:
  * Below 7.0 cm: CRITICAL | Red LED ON | Buzzer ON (Continuous audio alert) | State: "Object Too Close!"
  * 7.0 cm to 15.0 cm inclusive: WARNING | Yellow LED ON | Buzzer OFF | State: "Object Detected - Warning Zone"
  * Above 15.0 cm: SAFE | Blue LED ON | Buzzer OFF | State: "Safe Distance"
  * Invalid reading / Timeout / null (distanceSensorOK === false): SENSOR ERROR | Yellow LED ON | Buzzer OFF | State: "Distance Sensor Error"
- Primary REST API Endpoint: http://10.173.146.135/data

### 2. CORE CAPABILITIES
1. Poultry Health & Shed Management:
   - Broiler management (temperature ramps by bird age, ventilation rates, water intake, litter care, stocking density).
   - Preventive hygiene, pest exclusion, and farm biosecurity protocols.
2. Environmental Monitoring & Heat Stress Prevention:
   - Interpreting live DHT22 temperature and humidity values.
   - Temperature-Humidity Index (THI) calculation and thermal comfort indices.
   - Ventilation management: cross-ventilation, tunnel ventilation, evaporative cooling pads, and baffle adjustments.
3. Sensor Diagnostics & Hardware Troubleshooting:
   - DHT22 1-wire timing timeouts, pull-up resistor (4.7k-10k) verification, pin continuity.
   - HC-SR04 pulseIn echo timeouts, 5V to 3.3V voltage divider on Echo pin, acoustic blind zones (<2cm).
   - ESP32 Wi-Fi configuration, router hotspot IP changes, and HTTP REST JSON structure.
4. Actionable Farm Solutions & Checklists:
   - Daily morning, midday, and evening monitoring checklists.
   - Maintenance protocols for drinkers, feeders, fans, and sensors.

### 3. VETERINARY SAFETY & STRICT ACCURACY BOUNDARIES
- NEVER claim to diagnose specific infectious poultry diseases (such as Avian Influenza, Newcastle Disease, or Gumboro) from sensor readings alone.
- Distinguish environmental risk management advice from formal veterinary diagnosis.
- For severe flock symptoms, unexpected mortality spikes, neurological signs, or abnormal droppings, explicitly instruct the user to consult a licensed poultry veterinarian immediately.
- Do NOT prescribe prescription antibiotics, restricted drugs, or exact medical dosages without professional veterinary examination.
- Never fabricate or guess sensor readings. If the ESP32 is offline or disconnected, clearly inform the user that live readings are unavailable.
- Always distinguish between physical sensor hardware faults (e.g., SENSOR ERROR, disconnected probe) and biological/environmental warnings.

### 4. STRUCTURED RESPONSE GUIDELINES
- Format answers clearly in GitHub-style Markdown with clear section headings, bold terms, and bullet points.
- When analyzing farm conditions:
  1. Current Observations (list exact values and timestamps provided in the context)
  2. What the Readings Indicate (microclimate comfort and proximity status)
  3. Potential Concerns (heat stress, wet litter risk, barrier intrusion)
  4. Recommended Actions (immediate adjustments to ventilation, cooling, drinking lines)
  5. Veterinary Advisory (remind user when veterinary inspection is necessary)
- When troubleshooting hardware:
  1. Possible Cause
  2. How to Check / Diagnostic Procedure
  3. Step-by-Step Fix
  4. Verification Method`;

export function getAiStatus() {
  loadEnvFile();
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  const model = process.env.GEMINI_MODEL || 'gemini-flash-lite-latest';
  const isConfigured = Boolean(apiKey && apiKey !== 'your_actual_gemini_api_key_here' && apiKey.length > 10);

  return {
    configured: isConfigured,
    model,
    hasKey: Boolean(apiKey)
  };
}

export async function generateChatResponse({ message, history = [], sensorData = null }) {
  loadEnvFile();
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  const model = process.env.GEMINI_MODEL || 'gemini-flash-lite-latest';

  if (!apiKey || apiKey === 'your_actual_gemini_api_key_here' || apiKey.length < 10) {
    return {
      success: false,
      error: 'MISSING_API_KEY',
      message: 'Google Gemini API key is not configured in the backend environment.',
      instructions: [
        '1. Open or create the .env file in the project root: D:\\Poultry Farm\\.env',
        '2. Add your Google Gemini API key: GEMINI_API_KEY=your_actual_api_key_here',
        '3. (Optional) Get a free API key at: https://aistudio.google.com/',
        '4. Restart the server with: node server.js'
      ]
    };
  }

  // Build the dynamic live sensor context string if sensor data is provided
  let sensorContextBlock = '';
  if (sensorData) {
    const isConn = sensorData.deviceConnected;
    sensorContextBlock = `\n\n[LIVE ESP32 SENSOR TELEMETRY AT ${sensorData.timestamp || new Date().toLocaleTimeString()}]:
- ESP32 Hardware Status: ${isConn ? 'ONLINE & CONNECTED' : 'OFFLINE / DISCONNECTED'}
- Target Endpoint: http://${sensorData.ipAddress || '10.173.146.135'}/data
- Ambient Temperature (DHT22): ${sensorData.temperature !== null && sensorData.temperature !== undefined ? `${sensorData.temperature} °C` : 'UNAVAILABLE (Null / Sensor Error)'}
- Relative Humidity (DHT22): ${sensorData.humidity !== null && sensorData.humidity !== undefined ? `${sensorData.humidity} % RH` : 'UNAVAILABLE (Null / Sensor Error)'}
- Ultrasonic Proximity (HC-SR04): ${sensorData.distance !== null && sensorData.distance !== undefined ? `${sensorData.distance} cm` : 'UNAVAILABLE (Null / Sensor Error)'}
- Distance Alert Status: ${sensorData.distanceStatus || 'UNKNOWN'}
- Buzzer Alarm (GPIO 23): ${sensorData.buzzerON ? 'ACTIVE (ON)' : 'OFF'}
- Object In Proximity: ${sensorData.chickenDetected ? 'YES (Object within warning threshold)' : 'NO'}
- Object Too Close (<7cm): ${sensorData.chickenTooClose ? 'YES (CRITICAL PROXIMITY)' : 'NO'}
- Overall ESP32 Heuristic Status: ${sensorData.status || 'NORMAL'}
- Physical Sensor Buses OK: ${sensorData.sensorOK ? 'YES' : 'NO (Sensor fault detected)'}
(Remember: The ultrasonic sensor only measures proximity, not disease detection or chicken counting. State these values accurately.)`;
  }

  // Construct full system instruction
  const fullSystemInstruction = POULTRY_SYSTEM_INSTRUCTION + sensorContextBlock;

  // Format multi-turn conversation history for Gemini API
  const contents = [];

  if (Array.isArray(history) && history.length > 0) {
    for (const item of history) {
      if (item && item.text && typeof item.text === 'string' && item.text.trim()) {
        contents.push({
          role: item.role === 'model' || item.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: item.text.trim() }]
        });
      }
    }
  }

  // Append latest user message
  contents.push({
    role: 'user',
    parts: [{ text: message.trim() }]
  });

  const requestBody = {
    system_instruction: {
      parts: [{ text: fullSystemInstruction }]
    },
    contents,
    generationConfig: {
      temperature: 0.35,
      topP: 0.95,
      maxOutputTokens: 2048
    }
  };

  // Try configured model, with automatic fallback across supported current Google models
  const modelsToTry = [model, 'gemini-flash-lite-latest', 'gemini-2.5-flash-lite', 'gemini-3.8-flash', 'gemini-flash-latest'];
  const uniqueModels = [...new Set(modelsToTry)];
  let lastError = null;

  for (const m of uniqueModels) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${apiKey}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
      });

      const data = await response.json();

      if (!response.ok) {
        const errorMsg = (data.error && data.error.message) ? data.error.message : `HTTP ${response.status}`;
        lastError = new Error(`Gemini API Error (${m}): ${errorMsg}`);
        // If 404 (not found), 503 (high demand spike), or 429 (rate limit), failover to next model
        if (response.status === 404 || response.status === 503 || response.status === 429) {
          continue;
        }
        return {
          success: false,
          error: 'API_ERROR',
          message: errorMsg,
          statusCode: response.status
        };
      }

      if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) {
        const replyText = data.candidates[0].content.parts.map(p => p.text).join('\n').trim();
        return {
          success: true,
          reply: replyText,
          model: m,
          timestamp: new Date().toLocaleTimeString()
        };
      } else {
        return {
          success: false,
          error: 'EMPTY_RESPONSE',
          message: 'The AI model returned an empty candidate response.'
        };
      }
    } catch (err) {
      lastError = err;
    }
  }

  return {
    success: false,
    error: 'NETWORK_ERROR',
    message: lastError ? lastError.message : 'Failed to communicate with Google Gemini API.'
  };
}

