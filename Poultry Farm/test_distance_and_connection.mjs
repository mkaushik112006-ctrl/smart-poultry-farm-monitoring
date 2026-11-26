// Verification test for ESP32 live monitoring, distance thresholds, and sensorService
import { sensorService } from './src/services/sensorService.js';
import { DEFAULT_CONFIG, appConfig } from './src/data/config.js';

console.log('----------------------------------------------------');
console.log('Running ESP32 & Distance Monitor Verification Suite');
console.log('----------------------------------------------------');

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

// 1. Config Test
assert(DEFAULT_CONFIG.esp32Host === '10.173.146.135', 'Default ESP32 Host is 10.173.146.135');
assert(DEFAULT_CONFIG.pollingIntervalMs === 2500, 'Default polling interval is 2500 ms');

// 2. IP Sanitization Test
const cleaned = sensorService.setEsp32Host('http://10.173.146.135:80/data');
assert(cleaned === '10.173.146.135', 'setEsp32Host sanitizes http/port/endpoint prefix and suffix');

// 3. Distance Thresholds Test (<7cm, 7-15cm, >15cm, error)
const crit = sensorService.evaluateDistance(4.5, true);
assert(crit.status === 'CRITICAL' && crit.indicator === 'red' && crit.buzzerON === true && crit.message === 'Object Too Close!', 'Under 7cm triggers CRITICAL, Red indicator, and Buzzer ON');

const warnLower = sensorService.evaluateDistance(7.0, true);
assert(warnLower.status === 'WARNING' && warnLower.indicator === 'yellow' && warnLower.buzzerON === false, '7.0cm triggers WARNING, Yellow indicator, and Buzzer OFF');

const warnMid = sensorService.evaluateDistance(11.2, true);
assert(warnMid.status === 'WARNING' && warnMid.indicator === 'yellow' && warnMid.buzzerON === false && warnMid.message === 'Object Detected - Warning Zone', '11.2cm triggers WARNING, Yellow indicator, and Buzzer OFF');

const warnUpper = sensorService.evaluateDistance(15.0, true);
assert(warnUpper.status === 'WARNING' && warnUpper.indicator === 'yellow' && warnUpper.buzzerON === false, '15.0cm triggers WARNING, Yellow indicator, and Buzzer OFF');

const safe = sensorService.evaluateDistance(18.4, true);
assert(safe.status === 'SAFE' && safe.indicator === 'blue' && safe.buzzerON === false && safe.message === 'Safe Distance', 'Above 15cm triggers SAFE, Blue indicator, and Buzzer OFF');

const errNull = sensorService.evaluateDistance(null, false);
assert(errNull.status === 'SENSOR ERROR' && errNull.indicator === 'yellow' && errNull.buzzerON === false && errNull.message === 'Distance Sensor Error', 'Null or sensorOK=false triggers SENSOR ERROR, Yellow indicator, and Buzzer OFF');

// 4. Ingest Live ESP32 Payload Test
sensorService.ingestLivePayload({
  temperature: 28.4,
  humidity: 62.1,
  distance: 6.2,
  status: "CRITICAL",
  distanceStatus: "CRITICAL",
  chickenDetected: true,
  chickenTooClose: true,
  distanceSensorOK: true,
  sensorOK: true,
  deviceConnected: true,
  buzzerON: true,
  lastUpdatedMs: Date.now()
}, 32, 'direct');

const current = sensorService.getLatestTelemetry();
assert(current.temperature === 28.4, 'Temperature ingested correctly (28.4°C)');
assert(current.humidity === 62.1, 'Humidity ingested correctly (62.1%)');
assert(current.distance === 6.2, 'Distance ingested correctly (6.2cm)');
assert(current.distanceStatus === 'CRITICAL', 'Distance status is CRITICAL');
assert(current.buzzerON === true, 'Buzzer is ON');
assert(current.chickenTooClose === true, 'ChickenTooClose is true');
assert(current.deviceConnected === true, 'deviceConnected is true');
assert(current.connectionState === 'live', 'connectionState is live');

// Ingest Safe Reading
sensorService.ingestLivePayload({
  temperature: 27.9,
  humidity: 59.5,
  distance: 22.0,
  status: "NORMAL",
  distanceStatus: "SAFE",
  chickenDetected: false,
  chickenTooClose: false,
  distanceSensorOK: true,
  sensorOK: true,
  deviceConnected: true,
  buzzerON: false,
  lastUpdatedMs: Date.now()
}, 28, 'direct');

const currentSafe = sensorService.getLatestTelemetry();
assert(currentSafe.distance === 22.0, 'Distance updated to 22.0cm');
assert(currentSafe.distanceStatus === 'SAFE', 'Distance status is SAFE');
assert(currentSafe.buzzerON === false, 'Buzzer is OFF');
assert(currentSafe.status === 'NORMAL', 'Status is NORMAL');

// 5. Telemetry History Length
const history = sensorService.getTelemetryHistory();
assert(history.length >= 2, `Telemetry history contains points (${history.length} points)`);
assert(history[history.length - 1].distance === 22.0, 'Telemetry history records distance history');

console.log('----------------------------------------------------');
console.log(`Results: ${passed} passed, ${failed} failed.`);
console.log('----------------------------------------------------');
if (failed > 0) process.exit(1);
