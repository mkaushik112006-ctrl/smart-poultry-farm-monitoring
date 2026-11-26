// AvianPulse IoT - Precision Avian Agritech
// Unified Demo Data & Specification Constants

export const INITIAL_SENSOR_DATA = {
  mode: "demo", // 'demo' | 'connected' | 'disconnected' | 'error' | 'no-data'
  deviceConnected: false, // True hardware connection state
  isEmulating: true, // FreeRTOS simulation loop active
  lastUpdated: new Date().toISOString(),
  hardwareNotice: "Physical ESP32 hardware UART/Wi-Fi transmission pipeline is currently running in a local simulated loop emulator for engineering demonstration. All telemetry variables shown reflect synthetic flock-environment mathematical models for university clinics evaluation.",
  nodeId: "ESP32-DEV-SHED04-V1",
  macAddress: "24:6F:28:B4:9C:12",
  firmwareVersion: "v1.2.4-clinics-demo",
  ipAddress: "192.168.4.15",
  rssi: -58,
  uptime: "14h 22m 18s",
  freeHeap: 184320,
  totalHeap: 327680,
  chipTemp: 41.2,
  
  // Ambient Telemetry
  temperature: 30.0,
  tempTrend: "+0.4°C / 30m",
  tempTargetMin: 24.0,
  tempTargetMax: 31.0,
  tempCriticalMax: 33.0,
  tempStdDev: 0.3,
  
  humidity: 65.0,
  humidityTrend: "-1.2% / 30m",
  humidityTargetMin: 50.0,
  humidityTargetMax: 70.0,
  humidityCriticalMax: 75.0,
  dewPoint: 22.6,
  
  // Water & Feed
  waterDistanceCm: 28.5,
  waterPercentage: 75,
  waterLiters: 375,
  waterMaxLiters: 500,
  waterTankHeightCm: 120,
  waterEchoDurationUs: 1661,
  waterBurnRate: "~14.2 L/hr",
  
  feedDistanceCm: 34.0,
  feedPercentage: 68,
  feedKg: 510,
  feedMaxKg: 750,
  feedEchoDurationUs: 1980,
  feedAugerRate: "8.5 min/hr",

  // EcoScore & Actuators
  ecoScore: 88,
  flockVulnerabilityIndex: 14,
  thiIndex: 78.4,
  ammoniaPpm: 12.4,
  airVelocityMs: 2.1,
  
  actuators: {
    ledStatus: "NORMAL", // NORMAL (PULSING)
    buzzerStatus: "STANDBY", // STANDBY | ALARM
    relayExhaustFans: true, // CLOSED (ACTIVE 60% cycle)
    relayPadPump: false, // OPEN (STANDBY)
  }
};

export const INITIAL_BUFFER_PACKETS = [
  { id: "#PKT-84920", time: "14:32:05.112", temp: 30.0, humidity: 65.0, echoCm: 28.5, crc: "0x8E21", status: "OK" },
  { id: "#PKT-84919", time: "14:32:00.110", temp: 30.0, humidity: 65.1, echoCm: 28.5, crc: "0x4B3A", status: "OK" },
  { id: "#PKT-84918", time: "14:31:55.098", temp: 29.9, humidity: 65.2, echoCm: 28.6, crc: "0x3F10", status: "OK" },
  { id: "#PKT-84917", time: "14:31:50.088", temp: 29.9, humidity: 65.3, echoCm: 28.6, crc: "0x91DC", status: "OK" },
  { id: "#PKT-84916", time: "14:31:45.080", temp: 29.8, humidity: 65.2, echoCm: 28.5, crc: "0x11AB", status: "OK" },
];

export const INITIAL_BUS_EVENTS = [
  {
    id: 1,
    title: "DHT22 Sampling Period Active",
    detail: "Polling interval configured to 5000ms via FreeRTOS Task (Demo Loop).",
    time: "14:30:00 UTC+5:30",
    icon: "sensors",
    type: "primary"
  },
  {
    id: 2,
    title: "HC-SR04 Tank Geometry Calibration",
    detail: "Cylinder height 120cm, sensor offset 10cm. Liquid volume calibrated to 500L max.",
    time: "14:15:22 UTC+5:30",
    icon: "check",
    type: "secondary"
  },
  {
    id: 3,
    title: "ESP32 DevKit V1 Emulation Online",
    detail: "UART0 at 115200 baud streaming synthetic frames for evaluation grading.",
    time: "14:00:00 UTC+5:30",
    icon: "memory",
    type: "tertiary"
  }
];

export const INITIAL_ALERTS = [
  {
    id: "AP-ALT-1092",
    title: "Elevated Brood Area Humidity (65.2% RH > 60.0% Target Baseline)",
    severity: "warning",
    level: "WARNING • LEVEL 2",
    time: "Today, 14:18:20 (14 mins ago)",
    trigger: "Trigger: DHT22 Zone A (GPIO 4)",
    impact: "Prolonged relative humidity above 65% at 30°C promotes litter caking, accelerates uric acid ammonia volatilization, and significantly elevates coccidial oocyst sporulation probability across rearing floor mats.",
    recommendation: "Increase tunnel fan stage 2 minimum runtime by 15% (3 min on / 2 min off cycle); physically inspect drinker nipple line for micro-leaks or stuck ball bearings along Line Row 3.",
    recordedValue: "65.2% RH",
    pressure: "28 Pa",
    riskIndex: "44 / 100",
    acknowledged: false,
    checked: false
  },
  {
    id: "AP-ALT-1087",
    title: "Nipple Line Pressure Drop Discrepancy & Water Consumption Surge",
    severity: "warning",
    level: "WARNING • LEVEL 2",
    time: "Today, 13:55:04 (37 mins ago)",
    trigger: "Trigger: HC-SR04 Tank Echo + Header Flow Calculation",
    impact: "Estimated burn rate elevated to 14.8 L/hr vs expected flock baseline (11.5 L/hr for 4,200 birds at Day 28). Potential localized flooring saturation under manifold bank.",
    recommendation: "Inspect south nipple line pressure regulator, check standpipe water column gauge (nominal 20-25 cm WC), and check for dislodged drinker cups on Row 4.",
    recordedValue: "Flow Surge: +28.7%",
    pressure: "1.42 m Head",
    riskIndex: "Water:Feed 2.12 : 1",
    acknowledged: false,
    checked: false
  },
  {
    id: "AP-ALT-1044",
    title: "FreeRTOS ESP32 Sensor Health Baseline Re-calibrated",
    severity: "info",
    level: "INFORMATION • SYSTEM HEALTH",
    time: "Today, 12:00:00 (2h 32m ago)",
    trigger: "Trigger: Sub-GHz Node 04 Internal Heartbeat",
    impact: "Ultrasonic echo speed-of-sound baseline adjusted for 30.1°C temperature offset (c = 349.2 m/s via formula 331.3 + 0.606 * T). Tank depth calculation error margin narrowed from ±2.3% to ±0.4%.",
    recommendation: "Routine background acoustic compensation loop completed successfully. No technician action required.",
    recordedValue: "ESP32 Heap: 184 KB Free",
    pressure: "Wi-Fi RSSI: -54 dBm",
    riskIndex: "Audit Logged",
    acknowledged: true,
    checked: true
  }
];

export const VULNERABILITY_MATRIX = [
  {
    riskCategory: "Coccidiosis & Enteric Damp Litter",
    correlate: "RH > 65% + High Litter Moisture (>30%)",
    shedReading: "65.2% RH • 28 Pa Static",
    riskLevel: "Moderate Risk",
    riskClass: "bg-tertiary-fixed text-on-tertiary-fixed",
    confidence: "86%",
    barWidth: "86%",
    barColor: "bg-tertiary-container"
  },
  {
    riskCategory: "Heat Prostration & Panting Exhaustion",
    correlate: "THI Index > 84.0 + Low Air Velocity",
    shedReading: "THI 78.6 • Velocity 2.1 m/s",
    riskLevel: "Low Risk",
    riskClass: "bg-secondary-container text-on-secondary-container",
    confidence: "93%",
    barWidth: "93%",
    barColor: "bg-secondary"
  },
  {
    riskCategory: "Infectious Bronchitis Pre-disposition",
    correlate: "Thermal Fluctuation > 4.0°C/hr + NH3 > 25 ppm",
    shedReading: "ΔT = 0.8°C/hr • NH3 12.4 ppm",
    riskLevel: "Minimal",
    riskClass: "bg-surface-container-high text-on-surface-variant",
    confidence: "91%",
    barWidth: "91%",
    barColor: "bg-primary"
  },
  {
    riskCategory: "Contact Dermatitis / Footpad Lesions",
    correlate: "Persistent Floor Wetness > 35% under Nipples",
    shedReading: "14.8 L/hr surge (Local Row 4)",
    riskLevel: "Low Risk (Watch)",
    riskClass: "bg-secondary-container/70 text-on-secondary-container",
    confidence: "79%",
    barWidth: "79%",
    barColor: "bg-secondary"
  }
];

export const SENSOR_HARDWARE_HEALTH = [
  {
    identity: "DHT22 Temperature",
    icon: "device_thermostat",
    protocol: "1-Wire Digital (Custom Bitbang)",
    pin: "GPIO 4",
    status: "Simulated OK",
    loss: "0.0%",
    raw: "0x012C (300 = 30.0°C)",
    lastSync: "Just now"
  },
  {
    identity: "DHT22 Relative Humidity",
    icon: "humidity_percentage",
    protocol: "1-Wire Digital (Time-Coded)",
    pin: "GPIO 4",
    status: "Simulated OK",
    loss: "0.0%",
    raw: "0x028A (650 = 65.0%)",
    lastSync: "Just now"
  },
  {
    identity: "HC-SR04 Water Reservoir",
    icon: "water_drop",
    protocol: "Ultrasonic Pulse-Width TTL",
    pin: "Trig: G5 | Echo: G18",
    status: "Simulated OK",
    loss: "0.0%",
    raw: "1661 µs echo (28.5 cm)",
    lastSync: "1 sec ago"
  },
  {
    identity: "HC-SR04 Feed Hopper Silo",
    icon: "grain",
    protocol: "Ultrasonic Pulse-Width TTL",
    pin: "Trig: G19 | Echo: G21",
    status: "Standby (Cycle Inactive)",
    loss: "0.0%",
    raw: "1982 µs echo (34.0 cm)",
    lastSync: "3 mins ago (Periodic)"
  }
];

export const BOM_DATA = [
  {
    component: "ESP32 DevKit V1",
    specs: "240 MHz, 520 KB SRAM, 4MB Flash",
    voltage: "3.3V / 5.0V USB",
    pin: "Master Bus Controller",
    application: "Primary edge node, FreeRTOS orchestrator & Wi-Fi uplink",
    status: "Integrated Breadboard"
  },
  {
    component: "DHT22 / AM2302",
    specs: "-40~80°C (±0.5°), 0-100% RH (±2%)",
    voltage: "3.3V (VCC)",
    pin: "GPIO 4 (1-Wire + 4.7kΩ Pullup)",
    application: "Brooder zone microclimate & wet litter risk scoring",
    status: "Bench Bitbang Verified"
  },
  {
    component: "HC-SR04 Ultrasonic",
    specs: "2cm - 400cm (±3mm accuracy)",
    voltage: "5.0V with 3.3V divider",
    pin: "Trig: G5 | Echo: G18 (via 1k/2kΩ)",
    application: "Overhead water tank volumetric depletion monitoring",
    status: "Calibrated to 1000L"
  },
  {
    component: "Acoustic Piezo Buzzer & LED Array",
    specs: "85dB @ 10cm, Continuous Tone + High-Bright LEDs",
    voltage: "3.3V GPIO driven",
    pin: "Buzzer: G2 | Alert LED: G19",
    application: "Local fail-safe audio warning if shed thermal limit breached",
    status: "Circuit Functional"
  },
  {
    component: "MeanWell MDR-20-5",
    specs: "5V DC @ 3.0A (15W Max Ripple 80mV)",
    voltage: "85-264V AC Input",
    pin: "Screw Terminal Bus",
    application: "Shed electrical noise isolation (fans & feed auger spikes)",
    status: "Bench Tested"
  }
];

export const INITIAL_UART_LOGS = [
  "[14:32:00.110] [I] [ESP32-CORE]: DHT22 read OK -> T: 30.1C, H: 64.8% (chk: 0x4B3A)",
  "[14:32:02.450] [I] [ULTRASONIC]: Trig G5 high 10us -> Echo G18 width: 1661us -> Calc: 28.5cm",
  "[14:32:04.120] [I] [ULTRASONIC]: Trig G19 high 10us -> Echo G21 width: 1980us -> Calc: 34.0cm",
  "[14:32:05.000] [I] [WIFI-MQTT]: Packet #84920 packaged (48 bytes) -> Sent to local broker 192.168.4.1",
  "[14:32:07.890] [I] [STATUS-LED]: Heartbeat blink pulse dispatched via GPIO 2"
];
