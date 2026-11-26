// AvianPulse IoT - AI Assistant Integration Test Suite
// Tests prompt orchestration, sensor data injection, multi-turn history, API key validation, and response parsing

import { generateChatResponse, getAiStatus, POULTRY_SYSTEM_INSTRUCTION } from './src/services/geminiBackend.js';
import { aiService } from './src/services/aiService.js';
import { sensorService } from './src/services/sensorService.js';

console.log('====================================================');
console.log('AvianPulse IoT — Poultry AI Assistant Verification');
console.log('====================================================');

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`[PASS] ${message}`);
    passed++;
  } else {
    console.error(`[FAIL] ${message}`);
    failed++;
  }
}

// 1. System Instruction Pinout & Knowledge Checks
assert(POULTRY_SYSTEM_INSTRUCTION.includes('Smart Poultry Farm Monitoring with AI Disease Alerts'), 'System instruction has project name');
assert(POULTRY_SYSTEM_INSTRUCTION.includes('ESP32 DevKit V1'), 'System instruction specifies ESP32');
assert(POULTRY_SYSTEM_INSTRUCTION.includes('GPIO 4'), 'System instruction specifies DHT22 GPIO 4');
assert(POULTRY_SYSTEM_INSTRUCTION.includes('GPIO 5') && POULTRY_SYSTEM_INSTRUCTION.includes('GPIO 18'), 'System instruction specifies HC-SR04 TRIG GPIO 5 & ECHO GPIO 18');
assert(POULTRY_SYSTEM_INSTRUCTION.includes('GPIO 19') && POULTRY_SYSTEM_INSTRUCTION.includes('GPIO 21') && POULTRY_SYSTEM_INSTRUCTION.includes('GPIO 22'), 'System instruction specifies Red 19, Yellow 21, Blue 22 LEDs');
assert(POULTRY_SYSTEM_INSTRUCTION.includes('GPIO 23'), 'System instruction specifies Active-Low Buzzer GPIO 23');
assert(POULTRY_SYSTEM_INSTRUCTION.includes('Below 7.0 cm: CRITICAL') && POULTRY_SYSTEM_INSTRUCTION.includes('7.0 cm to 15.0 cm inclusive: WARNING') && POULTRY_SYSTEM_INSTRUCTION.includes('Above 15.0 cm: SAFE'), 'System instruction enforces exact distance thresholds');
assert(POULTRY_SYSTEM_INSTRUCTION.includes('The ultrasonic sensor measures object PROXIMITY only. It DOES NOT identify individual chickens'), 'System instruction explicitly bounds ultrasonic proximity measurement');
assert(POULTRY_SYSTEM_INSTRUCTION.includes('NEVER claim to diagnose specific infectious poultry diseases'), 'System instruction strictly bounds veterinary diagnosis');

// 2. Status & Missing API Key Checks
const status = getAiStatus();
assert(status.model === 'gemini-flash-lite-latest' || status.model === 'gemini-2.5-flash', 'AI model is configured');
assert(typeof status.configured === 'boolean', 'Status reports configuration state boolean');

// 3. Missing API Key Error Handling Test
// Temporarily simulate empty key to verify guard
const origKey = process.env.GEMINI_API_KEY;
process.env.GEMINI_API_KEY = '';
const noKeyResult = await generateChatResponse({ message: 'How do I prevent heat stress?' });
assert(noKeyResult.success === false, 'generateChatResponse gracefully rejects when API key is missing');
assert(noKeyResult.error === 'MISSING_API_KEY', 'Error code is MISSING_API_KEY');
assert(Array.isArray(noKeyResult.instructions) && noKeyResult.instructions.length >= 3, 'Instructions provided on how to configure GEMINI_API_KEY');
process.env.GEMINI_API_KEY = origKey;

// 4. Live Sensor Snapshot Retrieval Test
sensorService.ingestLivePayload({
  temperature: 29.5,
  humidity: 68.0,
  distance: 12.0,
  status: "NORMAL",
  distanceStatus: "WARNING",
  chickenDetected: true,
  chickenTooClose: false,
  distanceSensorOK: true,
  sensorOK: true,
  deviceConnected: true,
  buzzerON: false,
  lastUpdatedMs: Date.now()
}, 25, 'direct');

const snapshot = aiService.getLiveSensorSnapshot();
assert(snapshot.temperature === 29.5, 'Live snapshot contains accurate temperature (29.5°C)');
assert(snapshot.humidity === 68.0, 'Live snapshot contains accurate humidity (68.0%)');
assert(snapshot.distance === 12.0, 'Live snapshot contains accurate distance (12.0cm)');
assert(snapshot.distanceStatus === 'WARNING', 'Distance status evaluated as WARNING');
assert(snapshot.buzzerON === false, 'Buzzer evaluated as OFF');
assert(snapshot.deviceConnected === true, 'Device connectivity state is true');

// 5. Sensor Error Handling Test
sensorService.ingestLivePayload({
  temperature: null,
  humidity: null,
  distance: null,
  status: "SENSOR ERROR",
  distanceStatus: "SENSOR ERROR",
  chickenDetected: false,
  chickenTooClose: false,
  distanceSensorOK: false,
  sensorOK: false,
  deviceConnected: true,
  buzzerON: false,
  lastUpdatedMs: Date.now()
}, 30, 'direct');

const errorSnapshot = aiService.getLiveSensorSnapshot();
assert(errorSnapshot.temperature === null, 'Sensor error correctly preserves null temperature');
assert(errorSnapshot.distanceStatus === 'SENSOR ERROR', 'Sensor error correctly reports SENSOR ERROR');
assert(errorSnapshot.sensorOK === false, 'Sensor error reports sensorOK=false');

// 6. Conversation History Management
aiService.clearHistory();
assert(aiService.getState().messages.length === 0, 'Clear conversation resets message history to 0');

console.log('====================================================');
console.log(`Results: ${passed} passed, ${failed} failed.`);
console.log('====================================================');

if (failed > 0) process.exit(1);

