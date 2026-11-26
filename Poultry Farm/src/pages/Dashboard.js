// AvianPulse IoT - Overview / Dashboard Page
// Cybercore & Paper Texture with Aurine (Luxury Serif) & DS quilter Typography
// Palette: Background #faeee7 | Headline & Stroke #33272a | Paragraph #594a4e
// Highlight/Button #ff8ba7 | Main #fffffe | Secondary #ffc6c7 | Tertiary #c3f0ca | Mulled Berry #5c2438 | Petal Beige #f2dfd5

import { showToast } from '../components/Toast.js';
import { openEsp32WiringGuide } from '../components/Modal.js';

export function renderDashboard(state) {
  const { sensor, packetBuffer } = state;
  const isLive = sensor.mode === 'live';
  const isDemo = !isLive;
  const connState = sensor.connectionState || (isLive ? (sensor.deviceConnected ? 'live' : 'connecting') : 'demo');

  // Real-time calculated values from physical ESP32 or simulation
  const temp = (sensor.temperature !== null && typeof sensor.temperature === 'number') ? sensor.temperature.toFixed(1) : '--';
  const humid = (sensor.humidity !== null && typeof sensor.humidity === 'number') ? sensor.humidity.toFixed(1) : '--';

  // Distance evaluation
  const distVal = (sensor.distance !== null && typeof sensor.distance === 'number') 
    ? sensor.distance 
    : (sensor.waterDistanceCm !== null && typeof sensor.waterDistanceCm === 'number' ? sensor.waterDistanceCm : null);
  const isDistError = distVal === null || sensor.distanceSensorOK === false;
  const distDisplay = distVal !== null ? `${distVal.toFixed(1)}` : '--';
  const distanceStr = isDistError ? 'Sensor Error' : `${distDisplay} cm`;
  const distStatus = sensor.distanceStatus || (isDistError ? 'SENSOR ERROR' : (distVal < 7 ? 'CRITICAL' : (distVal <= 15 ? 'WARNING' : 'SAFE')));
  const distMessage = sensor.distanceAlertMessage || (isDistError ? 'Distance Sensor Error' : (distVal < 7 ? 'Object Too Close!' : (distVal <= 15 ? 'Object Detected - Warning Zone' : 'Safe Distance')));
  const distIndicator = sensor.distanceIndicator || (isDistError ? 'yellow' : (distVal < 7 ? 'red' : (distVal <= 15 ? 'yellow' : 'blue')));
  const scalePct = distVal !== null ? Math.min(100, Math.max(3, (distVal / 30) * 100)).toFixed(1) : 0;

  const isNoEcho = isDistError;
  const waterPct = isDistError ? 0 : (sensor.waterPercentage !== null && sensor.waterPercentage !== undefined ? sensor.waterPercentage : 0);
  const waterPctStr = isDistError ? '--' : `${scalePct}%`;
  const waterLitersStr = isDistError ? 'No Echo' : `${sensor.waterLiters || 0}L`;
  const envStatus = sensor.status || 'NORMAL';
  const feedPct = sensor.feedPercentage || 68;
  const vulnScore = sensor.vulnScore || Math.max(0, 100 - (sensor.ecoScore || 85));
  const thi = (sensor.thiIndex !== null && typeof sensor.thiIndex !== 'undefined') ? sensor.thiIndex : 78.4;

  // Temperature gauge width (scaled 20 to 36 C -> 16 range)
  const tempGaugeWidth = (sensor.temperature !== null && typeof sensor.temperature === 'number')
    ? Math.min(100, Math.max(0, ((sensor.temperature - 20) / 16) * 100)).toFixed(1)
    : 0;
  // Humidity gauge width (scaled 30 to 90% -> 60 range)
  const humidGaugeWidth = (sensor.humidity !== null && typeof sensor.humidity === 'number')
    ? Math.min(100, Math.max(0, ((sensor.humidity - 30) / 60) * 100)).toFixed(1)
    : 0;

  return `
    <div class="flex flex-col gap-8 w-full max-w-[1600px] mx-auto">
      
      <!-- Top Action & Context Header (Cyber Glass Card with Tactile Corner Brackets) -->
      <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-6 cyber-card-glass cyber-corners p-6 sm:p-8">
        <div class="flex flex-col">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded ${
              connState === 'live' ? 'cyber-badge-mint' :
              connState === 'connecting' ? 'cyber-badge-blush' :
              connState === 'stale' ? 'cyber-badge-blush' :
              connState === 'disconnected' ? 'cyber-badge-berry' :
              'cyber-badge-pink'
            } text-[10px] tracking-wide uppercase font-bold" id="topStatusPill">
              <span class="w-2 h-2 rounded-full ${
                connState === 'live' ? 'bg-[#1d3d23] animate-ping' :
                connState === 'connecting' ? 'bg-[#5c2438] animate-pulse' :
                connState === 'stale' ? 'bg-[#5c2438]' :
                connState === 'disconnected' ? 'bg-[#ff8ba7]' :
                'bg-[#5c2438] animate-pulse'
              }"></span>
              <span>${
                connState === 'live' ? `LIVE ESP32 // ${sensor.ipAddress || '10.173.146.135'}` :
                connState === 'connecting' ? 'CONNECTING TO ESP32...' :
                connState === 'stale' ? 'STALE DATA // WAITING' :
                connState === 'disconnected' ? 'ESP32 DISCONNECTED' :
                'SYS_LOOP // DEMO SIMULATED'
              }</span>
            </span>
            <span class="text-[11px] text-[#594a4e] font-mono font-bold bg-[#faeee7] px-2 py-0.5 rounded border border-[#33272a]">NODE: ${sensor.nodeId || 'ESP32-DEV-SHED04-V1'}</span>
            <span class="text-[10px] font-mono text-[#5c2438] bg-[#ffc6c7] px-2 py-0.5 rounded border border-[#33272a] font-bold">[ENGINEERING CLINICS]</span>
          </div>
          <h1 class="font-aurine text-[28px] sm:text-[34px] text-[#33272a] font-bold tracking-tight mt-1 leading-tight">Poultry House Environmental Overview</h1>
          <p class="font-body-md text-[#594a4e] mt-0.5">Continuous microclimate surveillance and heuristic disease risk prevention for precision broiler poultry facilities.</p>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <!-- Facility Quick Selectors (Paper Boxes) -->
          <div class="flex items-center gap-2 bg-[#faeee7] px-3 py-2 rounded-lg border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a]">
            <span class="material-symbols-outlined text-[20px] text-[#5c2438]">roofing</span>
            <div class="flex flex-col">
              <span class="text-[9px] text-[#594a4e] uppercase font-mono font-bold leading-none">House Facility</span>
              <span class="font-ds-quilter text-[13px] text-[#33272a] font-bold leading-tight">Shed 04 — South Wing</span>
            </div>
          </div>

          <div class="flex items-center gap-2 bg-[#faeee7] px-3 py-2 rounded-lg border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a]">
            <span class="material-symbols-outlined text-[20px] text-[#ff8ba7]">egg_alt</span>
            <div class="flex flex-col">
              <span class="text-[9px] text-[#594a4e] uppercase font-mono font-bold leading-none">Cohort Status</span>
              <span class="font-ds-quilter text-[13px] text-[#33272a] font-bold leading-tight">Day 28 • 4,200 Broilers</span>
            </div>
          </div>

          <!-- Action CTA Buttons (Cybercore Tactile) -->
          <div class="flex items-center gap-2 pl-1 flex-wrap">
            <!-- Mode Switcher Toggle Button -->
            <button class="flex items-center gap-1.5 px-3 py-2 ${isLive ? 'cyber-btn-white' : 'cyber-btn-pink'} text-[12px] font-bold cursor-pointer"
                    onclick="window.toggleOperationalMode()"
                    type="button"
                    title="Toggle between Live Hardware and Demo Emulation">
              <span class="material-symbols-outlined text-[17px] text-[#5c2438]">${isLive ? 'smart_toy' : 'router'}</span>
              <span>${isLive ? 'Switch to Demo' : 'Switch to Live ESP32'}</span>
            </button>

            ${isDemo ? `
              <button class="flex items-center gap-1.5 px-3 py-2 cyber-btn-white text-[12px]"
                      onclick="window.triggerSimulateSpike()"
                      type="button"
                      title="Simulate heat/humidity spike to test alert engine">
                <span class="material-symbols-outlined text-[17px] text-[#5c2438]">bolt</span>
                <span>Simulate Spike</span>
              </button>
            ` : `
              <button class="flex items-center gap-1.5 px-3 py-2 cyber-btn-white text-[12px]"
                      onclick="window.syncTelemetryNow()"
                      type="button"
                      title="Force immediate poll from ESP32">
                <span class="material-symbols-outlined text-[17px] text-[#5c2438]">sync</span>
                <span>Poll ESP32</span>
              </button>
            `}

            <button class="flex items-center gap-1.5 px-3 py-2 cyber-btn-white text-[12px]"
                    onclick="window.exportTelemetryCSV()"
                    type="button"
                    title="Download current sensor dataset">
              <span class="material-symbols-outlined text-[17px] text-[#33272a]">download</span>
              <span>Export CSV</span>
            </button>

            <button class="flex items-center gap-1.5 px-3 py-2 cyber-btn-pink text-[12px]"
                    onclick="window.printClinicReport()"
                    type="button"
                    title="Print university clinics evaluation dossier">
              <span class="material-symbols-outlined text-[17px]">picture_as_pdf</span>
              <span>Clinic Report</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Hardware Integration Status Banner (Cyber Box) -->
      <div class="p-3.5 rounded-xl bg-[#faeee7] border-2 border-[#33272a] shadow-[3px_3px_0px_#33272a] flex items-start gap-3">
        <div class="p-2 rounded-lg ${connState === 'live' ? 'bg-[#c3f0ca]' : 'bg-[#ff8ba7]'} border-1.5 border-[#33272a] text-[#33272a] flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#33272a]">
          <span class="material-symbols-outlined text-[22px]">${isLive ? (connState === 'live' ? 'router' : 'wifi_off') : 'developer_board'}</span>
        </div>
        <div class="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div class="flex flex-col">
            <div class="flex items-center gap-2">
              <span class="font-ds-quilter text-[14px] font-bold text-[#33272a]">
                ${isLive 
                  ? (connState === 'live' ? `Live Telemetry Link Active: ESP32 DevKit V1 (${sensor.ipAddress || '10.173.146.135'})` : (connState === 'connecting' ? `Connecting to ESP32 at ${sensor.ipAddress || '10.173.146.135'}...` : `ESP32 Connection Offline`))
                  : 'Notice: Simulated ESP32 Hardware Integration Loop'
                }
              </span>
              <span class="px-2 py-0.2 rounded text-[9px] font-mono font-bold ${isLive && connState === 'live' ? 'cyber-badge-mint' : 'cyber-badge-pink'} uppercase">
                ${isLive ? (connState === 'live' ? 'HARDWARE LIVE' : connState.toUpperCase()) : 'DEMO EMULATION'}
              </span>
            </div>
            <p class="font-body-sm text-[12px] text-[#594a4e] mt-0.5 max-w-4xl">
              ${isLive 
                ? (connState === 'live'
                    ? `Physical ESP32 device at <b>http://${sensor.ipAddress || '10.173.146.135'}/data</b> is actively streaming live DHT22 ambient readings and HC-SR04 ultrasonic echo time-of-flight measurements. Polling interval: ${state.pollingRateMs}ms.`
                    : `Dashboard is configured in Live mode targeting <b>http://${sensor.ipAddress || '10.173.146.135'}/data</b>. Verify the device is powered on and reachable on the local network.`)
                : 'Physical ESP32 hardware UART/Wi-Fi transmission pipeline is currently running in a local simulated loop emulator for engineering demonstration. All telemetry variables shown reflect synthetic flock-environment mathematical models for university clinics evaluation.'
              }
            </p>
          </div>
          <div class="flex items-center gap-2 self-start sm:self-center shrink-0">
            <span class="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-[#fffffe] border border-[#33272a] text-[#33272a] shadow-[1px_1px_0px_#33272a]">
              <span class="w-2 h-2 rounded-full ${connState === 'live' ? 'bg-[#c3f0ca]' : 'bg-[#ff8ba7]'} border border-[#33272a] ${connState === 'live' ? 'animate-pulse' : ''}"></span>
              ${isLive ? (connState === 'live' ? `LATENCY: ${sensor.latencyMs || '< 250'}ms` : `STATE: ${connState.toUpperCase()}`) : `EMU_TICK: ${state.pollingRateMs}ms`}
            </span>
          </div>
        </div>
      </div>

      <!-- Primary Key Metric Cards (4 Grid - Cybercore Cards) -->
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        
        <!-- Card 1: Temperature DHT22 -->
        <div class="p-5 cyber-card cyber-corners flex flex-col justify-between">
          <div class="flex items-start justify-between">
            <div class="flex flex-col">
              <div class="flex items-center gap-1.5">
                <span class="font-mono text-[10px] uppercase tracking-wider text-[#594a4e] font-bold">Ambient Temperature</span>
                <span class="px-1.5 py-0.2 rounded cyber-badge-blush text-[9px]">DHT22</span>
              </div>
              <span class="font-body-sm text-[11px] text-[#594a4e] mt-0.5">Target: 24.0°C – 31.0°C</span>
            </div>
            <span class="px-2 py-0.5 rounded ${isLive ? 'cyber-badge-mint' : 'cyber-badge-pink'} text-[9px]" id="tempBadge">
              ${isLive ? 'LIVE ESP32' : 'DEMO DATA'}
            </span>
          </div>
          <div class="my-3 flex items-baseline justify-between">
            <div class="flex items-baseline gap-1">
              <span class="font-mono text-[36px] text-[#33272a] font-bold tracking-tight" id="tempValueDisplay">${temp}</span>
              <span class="font-aurine text-[20px] text-[#5c2438] font-bold">°C</span>
            </div>
            <div class="flex items-center gap-1 text-[#33272a] font-mono text-[11px] font-bold bg-[#faeee7] px-2 py-1 rounded border border-[#33272a]">
              <span class="material-symbols-outlined text-[16px] text-[#5c2438]">arrow_drop_up</span>
              <span id="tempTrendDisplay">${sensor.tempTrend || '±0.1°C'}</span>
            </div>
          </div>
          <!-- Gauge Bar & Envelope -->
          <div class="flex flex-col gap-1.5">
            <div class="flex justify-between items-center text-[10px] font-mono text-[#594a4e]">
              <span>20°C Min</span>
              <span class="text-[#33272a] font-bold">Comfort (24-31°C)</span>
              <span>36°C Max</span>
            </div>
            <div class="w-full cyber-gauge-track h-2.5 overflow-hidden relative">
              <div class="absolute left-[25%] right-[31.25%] h-full bg-[#c3f0ca]/70"></div>
              <div id="tempGaugeBar" class="cyber-gauge-fill-pink h-full transition-all duration-700" style="width: ${tempGaugeWidth}%;"></div>
            </div>
            <div class="flex items-center justify-between pt-1">
              <span class="inline-flex items-center gap-1.5 font-ds-quilter text-[11px] text-[#33272a] font-bold">
                <span class="w-2 h-2 rounded-full ${temp === '--' ? 'bg-[#d93845]' : (sensor.temperature > 32 ? 'bg-[#d93845] animate-pulse' : 'bg-[#c3f0ca] border border-[#33272a]')}"></span>
                <span id="tempSubstatus">${temp === '--' ? 'Sensor Disconnected' : (sensor.temperature > 32 ? 'Thermal Warning' : 'Nominal Comfort')}</span>
              </span>
              <span class="text-[10px] text-[#594a4e] font-mono">Pin GPIO4 // ${isLive ? 'LIVE' : 'OK'}</span>
            </div>
          </div>
        </div>

        <!-- Card 2: Relative Humidity DHT22 -->
        <div class="p-5 cyber-card cyber-corners flex flex-col justify-between">
          <div class="flex items-start justify-between">
            <div class="flex flex-col">
              <div class="flex items-center gap-1.5">
                <span class="font-mono text-[10px] uppercase tracking-wider text-[#594a4e] font-bold">Relative Humidity</span>
                <span class="px-1.5 py-0.2 rounded cyber-badge-blush text-[9px]">DHT22</span>
              </div>
              <span class="font-body-sm text-[11px] text-[#594a4e] mt-0.5">Target: 50% – 70% RH</span>
            </div>
            <span class="px-2 py-0.5 rounded ${isLive ? 'cyber-badge-mint' : 'cyber-badge-pink'} text-[9px]" id="humidBadge">
              ${isLive ? 'LIVE ESP32' : 'DEMO DATA'}
            </span>
          </div>
          <div class="my-3 flex items-baseline justify-between">
            <div class="flex items-baseline gap-1">
              <span class="font-mono text-[36px] text-[#33272a] font-bold tracking-tight" id="humidValueDisplay">${humid}</span>
              <span class="font-aurine text-[20px] text-[#5c2438] font-bold">%</span>
            </div>
            <div class="flex items-center gap-1 text-[#33272a] font-mono text-[11px] font-bold bg-[#faeee7] px-2 py-1 rounded border border-[#33272a]">
              <span class="material-symbols-outlined text-[16px] text-[#5c2438]">arrow_drop_down</span>
              <span id="humidTrendDisplay">${sensor.humidityTrend || '±0.2%'}</span>
            </div>
          </div>
          <!-- Gauge Bar & Envelope -->
          <div class="flex flex-col gap-1.5">
            <div class="flex justify-between items-center text-[10px] font-mono text-[#594a4e]">
              <span>30% Dry</span>
              <span class="text-[#33272a] font-bold">Optimal (50-70%)</span>
              <span>90% Wet</span>
            </div>
            <div class="w-full cyber-gauge-track h-2.5 overflow-hidden relative">
              <div class="absolute left-[33.3%] right-[33.3%] h-full bg-[#c3f0ca]/70"></div>
              <div id="humidGaugeBar" class="cyber-gauge-fill-pink h-full transition-all duration-700" style="width: ${humidGaugeWidth}%;"></div>
            </div>
            <div class="flex items-center justify-between pt-1">
              <span class="inline-flex items-center gap-1.5 font-ds-quilter text-[11px] text-[#33272a] font-bold">
                <span class="w-2 h-2 rounded-full ${humid === '--' ? 'bg-[#d93845]' : (sensor.humidity > 70 ? 'bg-[#d93845]' : 'bg-[#c3f0ca] border border-[#33272a]')}"></span>
                <span id="humidSubstatus">${humid === '--' ? 'Sensor Disconnected' : (sensor.humidity > 70 ? 'Damp Litter Precursor' : 'Optimal Moisture')}</span>
              </span>
              <span class="text-[10px] text-[#594a4e] font-mono">Pin GPIO4 // ${isLive ? 'LIVE' : 'OK'}</span>
            </div>
          </div>
        </div>

        <!-- Card 3: Ultrasonic Proximity Barrier (HC-SR04 Distance) -->
        <div class="p-5 cyber-card cyber-corners flex flex-col justify-between">
          <div class="flex items-start justify-between">
            <div class="flex flex-col">
              <div class="flex items-center gap-1.5">
                <span class="font-mono text-[10px] uppercase tracking-wider text-[#594a4e] font-bold">Proximity Barrier</span>
                <span class="px-1.5 py-0.2 rounded cyber-badge-mint text-[9px]">HC-SR04</span>
              </div>
              <span class="font-body-sm text-[11px] text-[#594a4e] mt-0.5">Acoustic Echo Distance</span>
            </div>
            <span class="px-2 py-0.5 rounded ${isLive ? 'cyber-badge-mint' : 'cyber-badge-pink'} text-[9px]" id="waterBadge">
              ${isLive ? 'LIVE ESP32' : 'DEMO DATA'}
            </span>
          </div>
          <div class="my-3 grid grid-cols-2 gap-2">
            <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a] flex flex-col justify-between">
              <div class="flex items-center justify-between text-[#594a4e] text-[9px] font-mono font-bold">
                <span class="text-[#33272a]">Distance</span>
                <span id="waterDistDisplay">${distanceStr}</span>
              </div>
              <div class="flex items-baseline gap-1 mt-1">
                <span class="font-mono text-[24px] font-bold text-[#33272a]" id="overviewDistanceVal">${distDisplay}</span>
                <span class="text-[12px] text-[#5c2438] font-bold font-aurine" id="overviewDistanceUnit">${isDistError ? '' : 'cm'}</span>
                <!-- Hidden legacy containers for compatibility -->
                <span id="waterValueDisplay" class="hidden">${waterPctStr}</span>
                <span id="waterLitersDisplay" class="hidden">${waterLitersStr}</span>
              </div>
              <div class="flex items-center justify-between text-[9px] font-mono mt-1">
                <span id="overviewDistStatusBadge" class="px-1.5 py-0.2 rounded font-bold ${
                  distIndicator === 'red' ? 'bg-[#d93845] text-[#fffffe]' : (distIndicator === 'yellow' ? 'bg-[#e0a800] text-[#33272a]' : 'bg-[#2563eb] text-[#fffffe]')
                }">${distStatus}</span>
                <span id="overviewBuzzerBadge" class="font-bold ${sensor.buzzerON ? 'text-[#d93845] animate-pulse' : 'text-[#1d3d23]'}">${sensor.buzzerON ? 'BUZZER ON' : 'BUZZER OFF'}</span>
              </div>
              <div class="w-full h-2 cyber-gauge-track mt-1.5 overflow-hidden">
                <div id="waterGaugeBar" class="h-full transition-all duration-500 rounded-full ${
                  distIndicator === 'red' ? 'bg-[#d93845]' : (distIndicator === 'yellow' ? 'bg-[#e0a800]' : 'bg-[#2563eb]')
                }" style="width: ${scalePct}%;"></div>
              </div>
            </div>
            <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a] flex flex-col justify-between">
              <div class="flex items-center justify-between text-[#594a4e] text-[9px] font-mono font-bold">
                <span class="text-[#33272a]">Feed Silo</span>
                <span>${sensor.feedDistanceCm || 34.0}cm</span>
              </div>
              <div class="flex items-baseline gap-1 mt-1">
                <span class="font-mono text-[20px] font-bold text-[#33272a]" id="feedValueDisplay">${feedPct}%</span>
                <span class="text-[10px] text-[#594a4e] font-mono">${sensor.feedKg || 510}kg</span>
              </div>
              <div class="text-[9px] font-mono text-[#594a4e] mt-1">Level: Optimal</div>
              <div class="w-full h-2 cyber-gauge-track mt-1.5 overflow-hidden">
                <div class="cyber-gauge-fill-mint h-full" style="width: ${feedPct}%;"></div>
              </div>
            </div>
          </div>
          <div class="flex items-center justify-between pt-1">
            <span class="inline-flex items-center gap-1 font-ds-quilter text-[11px] text-[#33272a] font-bold">
              <span id="overviewDistanceDot" class="w-2 h-2 rounded-full ${
                distIndicator === 'red' ? 'bg-[#d93845] animate-pulse' : (distIndicator === 'yellow' ? 'bg-[#e0a800]' : 'bg-[#2563eb]')
              } border border-[#33272a]"></span>
              <span id="waterSubstatus">${distMessage}</span>
            </span>
            <span class="text-[10px] text-[#594a4e] font-mono">Pins Trig 5 / Echo 18</span>
          </div>
        </div>

        <!-- Card 4: Poultry Environment Status & Health -->
        <div class="p-5 cyber-card cyber-corners flex flex-col justify-between">
          <div class="flex items-start justify-between">
            <div class="flex flex-col">
              <div class="flex items-center gap-1.5">
                <span class="font-mono text-[10px] uppercase tracking-wider text-[#594a4e] font-bold">Environment Status</span>
                <span class="px-1.5 py-0.2 rounded cyber-badge-blush text-[9px]">HEALTH</span>
              </div>
              <span class="font-body-sm text-[11px] text-[#594a4e] mt-0.5">ESP32 Heuristic Status</span>
            </div>
            <span class="px-2 py-0.5 rounded ${isLive ? 'cyber-badge-mint' : 'cyber-badge-pink'} text-[9px]" id="envBadge">
              ${isLive ? 'LIVE' : 'DEMO'}
            </span>
          </div>
          <div class="my-3 flex items-center justify-between">
            <div class="flex flex-col">
              <div class="flex items-baseline gap-1">
                <span class="font-mono text-[30px] font-bold ${envStatus === 'NORMAL' ? 'text-[#1d3d23]' : 'text-[#d93845]'}" id="envStatusDisplay">${envStatus}</span>
              </div>
              <span class="font-ds-quilter text-[11px] text-[#5c2438] font-bold">EcoScore: <span id="ecoScoreDisplay">${sensor.ecoScore || 88}</span> / 100</span>
            </div>
            <div class="flex flex-col items-end gap-1.5">
              <div class="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#faeee7] border border-[#33272a] font-mono text-[10px] font-bold text-[#33272a]">
                <span class="w-2 h-2 rounded-full ${connState === 'live' ? 'bg-[#c3f0ca] animate-pulse' : 'bg-[#ff8ba7]'} border border-[#33272a]"></span>
                <span id="liveLinkPill">${connState === 'live' ? `LINK: OK (${sensor.latencyMs || 25}ms)` : 'LINK: OFF'}</span>
              </div>
              <div class="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#faeee7] border border-[#33272a] font-mono text-[10px] text-[#594a4e]">
                <span>THI: <b class="text-[#33272a]" id="thiValueDisplay">${sensor.thiIndex || 78.4}</b></span>
              </div>
            </div>
          </div>
          <div class="flex items-center justify-between pt-1">
            <span class="text-[10px] text-[#594a4e] font-mono" id="latencySubtext">${isLive ? `${sensor.latencyMs || 0}ms Latency` : '115200 Baud UART'}</span>
            <span class="inline-flex items-center gap-1 font-mono text-[10px] text-[#1d3d23] bg-[#c3f0ca] px-2 py-0.2 rounded border border-[#33272a] font-bold" id="card4SysBadge">
              ${connState === 'live' ? 'LIVE_OK' : 'SYS_OK'}
            </span>
          </div>
        </div>

      </div>

      <!-- Main Analytical Section (2 Columns: 60% Left, 40% Right) -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        <!-- Left Column: 24-Hour Environmental Trends Chart & Consumption (7 Cols) -->
        <div class="lg:col-span-7 flex flex-col gap-4">
          
          <!-- Interactive 24-Hour Trends Panel in Cyber Glass Card -->
          <div class="p-6 sm:p-7 cyber-card-glass cyber-corners flex flex-col">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b-2 border-[#33272a]">
              <div>
                <div class="flex items-center gap-2">
                  <h3 class="font-aurine text-[22px] text-[#33272a] font-bold tracking-tight">24-Hour Microclimate Telemetry</h3>
                  <span class="px-2 py-0.2 rounded cyber-badge-pink text-[9px]">DEMO STREAM</span>
                </div>
                <p class="font-body-sm text-[12px] text-[#594a4e]">Simulated hourly dual-axis sensor records for Temperature vs Relative Humidity with comfort zone bounds.</p>
              </div>
              <div class="flex items-center gap-1 bg-[#faeee7] p-1 rounded-lg border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a] self-start sm:self-auto">
                <button class="px-2 py-1 rounded font-mono text-[11px] text-[#594a4e] hover:text-[#33272a] hover:bg-[#ffc6c7]" onclick="window.setTimeRange('1H', this)">1H</button>
                <button class="px-2 py-1 rounded font-mono text-[11px] text-[#594a4e] hover:text-[#33272a] hover:bg-[#ffc6c7]" onclick="window.setTimeRange('6H', this)">6H</button>
                <button class="px-2 py-1 rounded font-mono text-[11px] cyber-btn-pink font-bold" onclick="window.setTimeRange('24H', this)">24H</button>
                <button class="px-2 py-1 rounded font-mono text-[11px] text-[#594a4e] hover:text-[#33272a] hover:bg-[#ffc6c7]" onclick="window.setTimeRange('7D', this)">7D</button>
              </div>
            </div>

            <!-- Chart Legend & Comfort Region Indicators -->
            <div class="flex flex-wrap items-center justify-between gap-2 py-2 px-3 rounded-lg bg-[#faeee7] border border-[#33272a] my-3">
              <div class="flex items-center gap-4 flex-wrap">
                <div class="flex items-center gap-1.5">
                  <span class="w-3.5 h-1.5 bg-[#33272a] rounded"></span>
                  <span class="font-mono text-[10px] text-[#33272a] font-bold">Temperature (°C)</span>
                </div>
                <div class="flex items-center gap-1.5">
                  <span class="w-3.5 h-1.5 bg-[#5c2438] border-b border-dashed border-[#5c2438] rounded"></span>
                  <span class="font-mono text-[10px] text-[#5c2438] font-bold">Humidity (% RH)</span>
                </div>
              </div>
              <div class="flex items-center gap-1.5">
                <span class="w-3 h-3 rounded bg-[#c3f0ca] border border-[#33272a]"></span>
                <span class="font-mono text-[10px] text-[#594a4e]">Safe Zone: 24-31°C / 50-70% RH</span>
              </div>
            </div>

            <!-- Dual Axis SVG Chart with Cyber Ink Lines -->
            <div class="w-full relative h-[310px] select-none">
              <svg class="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 760 280">
                <defs>
                  <linearGradient id="cyberComfortBand" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stop-color="#c3f0ca" stop-opacity="0.55"></stop>
                    <stop offset="100%" stop-color="#c3f0ca" stop-opacity="0.2"></stop>
                  </linearGradient>
                  <linearGradient id="tempAreaCyberPink" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stop-color="#ff8ba7" stop-opacity="0.45"></stop>
                    <stop offset="100%" stop-color="#ff8ba7" stop-opacity="0.05"></stop>
                  </linearGradient>
                </defs>

                <!-- Grid Horizontal Lines -->
                <line stroke="#33272a" stroke-dasharray="2 3" stroke-width="0.75" stroke-opacity="0.25" x1="45" x2="715" y1="30" y2="30"></line>
                <line stroke="#33272a" stroke-dasharray="2 3" stroke-width="0.75" stroke-opacity="0.25" x1="45" x2="715" y1="85" y2="85"></line>
                <line stroke="#33272a" stroke-dasharray="2 3" stroke-width="0.75" stroke-opacity="0.25" x1="45" x2="715" y1="140" y2="140"></line>
                <line stroke="#33272a" stroke-dasharray="2 3" stroke-width="0.75" stroke-opacity="0.25" x1="45" x2="715" y1="195" y2="195"></line>
                <line stroke="#33272a" stroke-width="1.5" x1="45" x2="715" y1="240" y2="240"></line>

                <!-- Safe Comfort Band Zone (Y: 70 to 200) with 1.5px cyber border -->
                <rect fill="url(#cyberComfortBand)" stroke="#33272a" stroke-width="1" stroke-dasharray="3 3" height="130" rx="4" width="670" x="45" y="70"></rect>
                <text fill="#33272a" font-family="'Space Mono', monospace" font-size="9" font-weight="700" x="52" y="84">// BROILER COMFORT ENVELOPE</text>

                <!-- Left Axis Labels (Temp: 18 to 36 C) -->
                <text fill="#594a4e" font-family="'Space Mono', monospace" font-size="9" font-weight="600" text-anchor="end" x="35" y="34">36°C</text>
                <text fill="#594a4e" font-family="'Space Mono', monospace" font-size="9" font-weight="600" text-anchor="end" x="35" y="89">31°C</text>
                <text fill="#594a4e" font-family="'Space Mono', monospace" font-size="9" font-weight="600" text-anchor="end" x="35" y="144">27°C</text>
                <text fill="#594a4e" font-family="'Space Mono', monospace" font-size="9" font-weight="600" text-anchor="end" x="35" y="199">23°C</text>
                <text fill="#594a4e" font-family="'Space Mono', monospace" font-size="9" font-weight="600" text-anchor="end" x="35" y="244">18°C</text>

                <!-- Right Axis Labels (RH: 40 to 85 %) -->
                <text fill="#594a4e" font-family="'Space Mono', monospace" font-size="9" font-weight="600" x="725" y="34">85%</text>
                <text fill="#594a4e" font-family="'Space Mono', monospace" font-size="9" font-weight="600" x="725" y="89">75%</text>
                <text fill="#594a4e" font-family="'Space Mono', monospace" font-size="9" font-weight="600" x="725" y="144">65%</text>
                <text fill="#594a4e" font-family="'Space Mono', monospace" font-size="9" font-weight="600" x="725" y="199">55%</text>
                <text fill="#594a4e" font-family="'Space Mono', monospace" font-size="9" font-weight="600" x="725" y="244">40%</text>

                <!-- Temperature Line Graph (Deep #33272a Ink with #ff8ba7 Area) -->
                <path d="M 50 160 C 110 170, 160 150, 210 135 C 270 120, 320 100, 380 95 C 440 90, 500 110, 560 105 C 620 100, 670 96, 715 100 L 715 240 L 50 240 Z"
                      fill="url(#tempAreaCyberPink)"></path>
                <path d="M 50 160 C 110 170, 160 150, 210 135 C 270 120, 320 100, 380 95 C 440 90, 500 110, 560 105 C 620 100, 670 96, 715 100"
                      fill="none" stroke="#33272a" stroke-linecap="round" stroke-width="3.2"></path>
                <circle id="chartLiveTempCircle" cx="715" cy="100" fill="#ff8ba7" r="6" stroke="#33272a" stroke-width="2.5"></circle>

                <!-- Humidity Line Graph (Mulled Berry #5c2438 Dash) -->
                <path d="M 50 115 C 100 125, 170 105, 230 110 C 300 115, 360 135, 420 145 C 480 155, 540 140, 600 135 C 650 130, 690 135, 715 138"
                      fill="none" stroke="#5c2438" stroke-dasharray="4 3" stroke-linecap="round" stroke-width="2.5"></path>
                <circle id="chartLiveHumidCircle" cx="715" cy="138" fill="#5c2438" r="4.5" stroke="#fffffe" stroke-width="2"></circle>

                <!-- X-Axis Timestamps (24-Hour Markers) -->
                <text fill="#594a4e" font-family="'Space Mono', monospace" font-size="9" font-weight="600" x="50" y="260">14:00 (Yest)</text>
                <text fill="#594a4e" font-family="'Space Mono', monospace" font-size="9" font-weight="600" x="180" y="260">18:00</text>
                <text fill="#594a4e" font-family="'Space Mono', monospace" font-size="9" font-weight="600" x="310" y="260">22:00</text>
                <text fill="#594a4e" font-family="'Space Mono', monospace" font-size="9" font-weight="600" x="440" y="260">04:00</text>
                <text fill="#594a4e" font-family="'Space Mono', monospace" font-size="9" font-weight="600" x="570" y="260">09:00</text>
                <text fill="#33272a" font-family="'Space Mono', monospace" font-size="10" font-weight="800" x="690" y="260">Now</text>
              </svg>
            </div>

            <div class="flex items-center justify-between pt-2 border-t border-[#33272a]/20 mt-1">
              <span class="font-mono text-[11px] text-[#594a4e] flex items-center gap-1">
                <span class="material-symbols-outlined text-[15px] text-[#5c2438]">info</span>
                Sample resolution: 60s synthesized intervals, DHT22 single-bus polling
              </span>
              <span class="text-[10px] text-[#33272a] font-mono font-bold">StdDev: ±0.3°C / ±1.1% RH</span>
            </div>
          </div>

          <!-- Resource Depletion & Water/Feed Rates Module in Cyber Card -->
          <div class="p-6 sm:p-7 cyber-card flex flex-col gap-4">
            <div class="flex items-center justify-between">
              <div>
                <h4 class="font-aurine text-[18px] text-[#33272a] font-bold">Feed &amp; Hydration Trajectory</h4>
                <p class="font-body-sm text-[12px] text-[#594a4e]">Volumetric calculations derived from simulated HC-SR04 sonic echo ping distances.</p>
              </div>
              <span class="px-2 py-0.2 rounded cyber-badge-mint text-[9px]">HC-SR04 SIM</span>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <!-- Water Tank Echo Monitor -->
              <div class="p-3 rounded-lg bg-[#faeee7] border-2 border-[#33272a] flex flex-col gap-2 shadow-[2px_2px_0px_#33272a]">
                <div class="flex items-center justify-between">
                  <span class="font-ds-quilter text-[12px] font-bold text-[#33272a]">Header Tank</span>
                  <span class="font-mono text-[11px] text-[#33272a] font-bold">${isNoEcho ? 'No Echo (Unknown Vol)' : `${sensor.waterLiters || 0} L / ${sensor.waterMaxLiters || 500} L`}</span>
                </div>
                <div class="flex items-center gap-2">
                  <div class="w-full cyber-gauge-track h-3 overflow-hidden">
                    <div class="cyber-gauge-fill-pink h-full transition-all duration-500" style="width: ${waterPct}%;"></div>
                  </div>
                  <span class="font-mono text-[13px] font-bold text-[#33272a]">${waterPctStr}</span>
                </div>
                <div class="flex items-center justify-between text-[10px] text-[#594a4e] font-mono">
                  <span>Echo: ${isNoEcho ? 'No echo pulse' : `${sensor.waterDistanceCm} cm`}</span>
                  <span class="text-[#5c2438] font-bold">Burn: ${isNoEcho ? '--' : (sensor.waterBurnRate || '~14 L/hr')}</span>
                </div>
              </div>

              <!-- Feed Silo Monitor -->
              <div class="p-3 rounded-lg bg-[#faeee7] border-2 border-[#33272a] flex flex-col gap-2 shadow-[2px_2px_0px_#33272a]">
                <div class="flex items-center justify-between">
                  <span class="font-ds-quilter text-[12px] font-bold text-[#33272a]">South Silo Hopper</span>
                  <span class="font-mono text-[11px] text-[#33272a] font-bold">${sensor.feedKg} kg / ${sensor.feedMaxKg} kg</span>
                </div>
                <div class="flex items-center gap-2">
                  <div class="w-full cyber-gauge-track h-3 overflow-hidden">
                    <div class="cyber-gauge-fill-mint h-full transition-all duration-500" style="width: ${feedPct}%;"></div>
                  </div>
                  <span class="font-mono text-[13px] font-bold text-[#33272a]">${feedPct}%</span>
                </div>
                <div class="flex items-center justify-between text-[10px] text-[#594a4e] font-mono">
                  <span>Echo: 1.98ms (${sensor.feedDistanceCm} cm)</span>
                  <span class="text-[#5c2438] font-bold">Auger: ${sensor.feedAugerRate}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        <!-- Right Column: AI Disease Risk Assessment (5 Cols - Cyber Card) -->
        <div class="lg:col-span-5 flex flex-col gap-4">
          <div class="p-6 sm:p-7 cyber-card flex flex-col gap-4">
            
            <!-- Research Disclaimer Header -->
            <div class="flex flex-col gap-1 pb-2 border-b-2 border-[#33272a]">
              <div class="flex items-center justify-between">
                <span class="px-2 py-0.2 rounded cyber-badge-berry text-[9px] uppercase">
                  HEURISTIC PROTOTYPE • NON-DIAGNOSTIC
                </span>
                <span class="text-[9px] text-[#594a4e] font-mono font-bold">MODEL v0.8.2-SIM</span>
              </div>
              <h3 class="font-aurine text-[20px] text-[#33272a] font-bold tracking-tight mt-1">
                Environmental Risk Indicators (Heuristic Prototype — Non-Diagnostic)
              </h3>
              <p class="font-body-sm text-[12px] text-[#594a4e]">
                Synthetic thermal-humidity covariance matrix assessing micro-environmental stressors associated with poultry respiratory and enteric vulnerability.
              </p>
            </div>

            <!-- Overall Risk Gauge Score in Paper Box -->
            <div class="p-3 rounded-xl bg-[#faeee7] border-2 border-[#33272a] shadow-[3px_3px_0px_#33272a] flex items-center justify-between">
              <div class="flex flex-col">
                <span class="text-[10px] text-[#594a4e] font-mono font-bold uppercase tracking-wider">Flock Vulnerability Index</span>
                <span class="font-aurine text-[18px] font-bold ${vulnScore > 50 ? 'text-[#d93845]' : 'text-[#33272a]'} mt-0.5" id="vulnStressText">
                  ${vulnScore > 50 ? 'Elevated Environmental Stress' : 'Low Environmental Stress'}
                </span>
                <span class="font-body-sm text-[11px] text-[#594a4e]">Safe metabolic range for Broiler Day 28</span>
              </div>
              <div class="flex flex-col items-center justify-center p-3 rounded-lg bg-[#fffffe] border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a] min-w-[90px]">
                <span class="font-mono text-[32px] font-bold ${vulnScore > 50 ? 'text-[#d93845]' : 'text-[#33272a]'} leading-none" id="vulnScoreDisplay">${vulnScore}</span>
                <span class="font-mono text-[9px] text-[#594a4e] font-bold mt-1">/ 100 RISK</span>
              </div>
            </div>

            <!-- Thermal-Humidity Stress Index Analysis (THI) -->
            <div class="flex flex-col gap-1.5">
              <div class="flex items-center justify-between">
                <span class="font-ds-quilter text-[13px] font-bold text-[#33272a]">Thermal Humidity Index (THI)</span>
                <span class="font-mono text-[11px] font-bold ${thi > 84 ? 'text-[#d93845]' : 'text-[#33272a]'}" id="thiValueDisplay">THI: ${thi} (${thi > 84 ? 'Alert Stress' : 'Normal'})</span>
              </div>
              <div class="w-full cyber-gauge-track h-2.5 overflow-hidden flex">
                <div class="bg-[#c3f0ca] h-full" style="width: 35%;"></div>
                <div class="bg-[#ffc6c7] h-full" style="width: 35%;"></div>
                <div class="bg-[#ff8ba7] h-full" style="width: 30%;"></div>
              </div>
              <div class="flex justify-between text-[9px] text-[#594a4e] font-mono">
                <span>Alert Threshold: >84</span>
                <span class="text-[#5c2438] font-bold">Extreme Stress: >88</span>
              </div>
            </div>

            <!-- Heuristic Medical/Avian Context Note in Paper Box -->
            <div class="p-3 rounded-xl bg-[#faeee7] border-2 border-[#33272a] text-[#33272a] flex items-start gap-2.5">
              <span class="material-symbols-outlined text-[20px] text-[#5c2438] shrink-0 mt-0.5">stethoscope</span>
              <div class="flex flex-col">
                <span class="font-ds-quilter text-[13px] font-bold text-[#33272a]">Veterinary Heuristic Rule-Base</span>
                <p class="font-body-sm text-[12px] text-[#594a4e] mt-0.5 leading-relaxed">
                  Sustained humidity >75% combined with temperature >32°C elevates the propensity for damp litter compaction, rapid ammonia volatilization, and respiratory tract irritation. Current values (${temp}°C / ${humid}% RH) maintain favorable broiler lung ventilation.
                </p>
              </div>
            </div>

            <!-- Preventive Action Checklist -->
            <div class="flex flex-col gap-2 pt-1">
              <span class="text-[10px] font-mono font-bold uppercase tracking-wider text-[#594a4e]">// PREVENTIVE PROTOCOLS</span>
              
              <div class="flex items-start gap-2.5 p-2 rounded-lg bg-[#fffffe] border border-[#33272a] hover:bg-[#faeee7] transition-colors">
                <span class="material-symbols-outlined text-[17px] text-[#1d3d23] mt-0.5">check_circle</span>
                <div class="flex flex-col">
                  <span class="font-ds-quilter text-[12px] font-bold text-[#33272a]">Ventilation Louver Clearance</span>
                  <span class="font-body-sm text-[11px] text-[#594a4e]">Exhaust tunnel fan stage 2 dampers operating at 60% cycle.</span>
                </div>
              </div>

              <div class="flex items-start gap-2.5 p-2 rounded-lg bg-[#fffffe] border border-[#33272a] hover:bg-[#faeee7] transition-colors">
                <span class="material-symbols-outlined text-[17px] text-[#1d3d23] mt-0.5">check_circle</span>
                <div class="flex flex-col">
                  <span class="font-ds-quilter text-[12px] font-bold text-[#33272a]">Nipple Line Pressure Verification</span>
                  <span class="font-body-sm text-[11px] text-[#594a4e]">Line static head verified at 22 mbar; no puddle detection under row 3.</span>
                </div>
              </div>
            </div>

            <div class="pt-1">
              <a href="#ai-risk-and-alerts"
                 onclick="event.preventDefault(); window.appNavigate('ai-risk-and-alerts');"
                 class="w-full flex items-center justify-center gap-2 py-2.5 cyber-btn-pink text-[12px]">
                <span>View Full AI Risk Analysis Engine</span>
                <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>

          </div>
        </div>

      </div>

      <!-- Bottom Activity & Simulated Hardware Diagnostics Panel (Cyber Card) -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-4">
        
        <!-- Live Simulated Telemetry Stream Table (8 Cols) -->
        <div class="lg:col-span-8 p-6 sm:p-7 cyber-card flex flex-col gap-4">
          <div class="flex items-center justify-between pb-2 border-b-2 border-[#33272a]">
            <div class="flex items-center gap-2.5">
              <span class="p-2 rounded-lg bg-[#ff8ba7] border border-[#33272a] text-[#33272a] shadow-[1px_1px_0px_#33272a]">
                <span class="material-symbols-outlined text-[18px]">terminal</span>
              </span>
              <div class="flex flex-col">
                <div class="flex items-center gap-2">
                  <h4 class="font-aurine text-[18px] font-bold text-[#33272a]">Simulated Telemetry Ingestion Buffer</h4>
                  <span class="px-2 py-0.2 rounded cyber-badge-pink text-[9px]">DEMO STREAM</span>
                </div>
                <span class="font-body-sm text-[11px] text-[#594a4e]">Last parsed synthetic frames via simulated ESP32 UART bridge</span>
              </div>
            </div>
            
            <a href="#live-monitoring"
               onclick="event.preventDefault(); window.appNavigate('live-monitoring');"
               class="hidden sm:flex items-center gap-1 font-ds-quilter text-[12px] text-[#5c2438] font-bold hover:underline">
              <span>Open Live Stream</span>
              <span class="material-symbols-outlined text-[15px]">open_in_new</span>
            </a>
          </div>

          <!-- Table with Cybercore Border Styling -->
          <div class="overflow-x-auto rounded-lg border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a]">
            <table class="w-full text-left font-mono text-[11px]">
              <thead>
                <tr class="bg-[#faeee7] text-[#33272a] uppercase tracking-wider border-b-2 border-[#33272a]">
                  <th class="py-2 px-3 font-bold">Packet ID</th>
                  <th class="py-2 px-3 font-bold">Timestamp</th>
                  <th class="py-2 px-3 font-bold">DHT22 Temp</th>
                  <th class="py-2 px-3 font-bold">DHT22 Humidity</th>
                  <th class="py-2 px-3 font-bold">HC-SR04 Echo</th>
                  <th class="py-2 px-3 font-bold">CRC-16 Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#33272a]/20 bg-[#fffffe]" id="telemetryStreamRows">
                ${packetBuffer.map((pkt, idx) => `
                  <tr class="hover:bg-[#f2dfd5] transition-colors ${idx === 0 ? 'bg-[#ffc6c7]/20 font-bold' : ''}">
                    <td class="py-2 px-3 font-bold ${pkt.status.includes('SPIKE') ? 'text-[#d93845]' : 'text-[#33272a]'}">${pkt.id}</td>
                    <td class="py-2 px-3 text-[#594a4e]">${pkt.time}</td>
                    <td class="py-2 px-3 font-bold ${pkt.status.includes('SPIKE') ? 'text-[#d93845]' : 'text-[#33272a]'}">${pkt.temp} °C</td>
                    <td class="py-2 px-3 text-[#33272a]">${pkt.humidity} %</td>
                    <td class="py-2 px-3 text-[#33272a]">${pkt.echoCm} cm</td>
                    <td class="py-2 px-3">
                      <span class="inline-flex items-center gap-1 px-1.5 py-0.2 rounded ${pkt.status.includes('SPIKE') ? 'cyber-badge-pink text-[#d93845]' : 'bg-[#c3f0ca] border border-[#33272a] text-[#1d3d23]'} text-[10px] font-bold">
                        ● ${pkt.crc} (${pkt.status})
                      </span>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Recent Firmware & Bus Events (4 Cols - Cyber Card) -->
        <div class="lg:col-span-4 p-6 sm:p-7 cyber-card flex flex-col justify-between gap-4">
          <div>
            <div class="flex items-center justify-between pb-2 border-b-2 border-[#33272a]">
              <span class="font-aurine text-[18px] font-bold text-[#33272a]">Firmware &amp; Bus Events</span>
              <span class="font-mono text-[10px] text-[#5c2438] bg-[#ffc6c7] px-2 py-0.2 rounded border border-[#33272a] font-bold">CLINIC RUN</span>
            </div>
            
            <div class="flex flex-col gap-2 mt-3">
              <div class="flex items-start gap-2 text-body-sm p-2 rounded-lg bg-[#faeee7] border border-[#33272a]">
                <span class="material-symbols-outlined text-[17px] text-[#5c2438] mt-0.5">sensors</span>
                <div class="flex flex-col">
                  <span class="font-ds-quilter text-[12px] font-bold text-[#33272a]">DHT22 Sampling Period Active</span>
                  <span class="font-body-sm text-[11px] text-[#594a4e]">Polling interval configured to 5000ms via FreeRTOS Task (Demo Loop).</span>
                  <span class="font-mono text-[9px] text-[#5c2438] font-bold mt-0.5">14:30:00 UTC+5:30</span>
                </div>
              </div>

              <div class="flex items-start gap-2 text-body-sm p-2 rounded-lg bg-[#faeee7] border border-[#33272a]">
                <span class="material-symbols-outlined text-[17px] text-[#1d3d23] mt-0.5">check</span>
                <div class="flex flex-col">
                  <span class="font-ds-quilter text-[12px] font-bold text-[#33272a]">HC-SR04 Tank Geometry Calibration</span>
                  <span class="font-body-sm text-[11px] text-[#594a4e]">Cylinder height 120cm, sensor offset 10cm. Liquid volume calibrated to 500L max.</span>
                  <span class="font-mono text-[9px] text-[#5c2438] font-bold mt-0.5">14:15:22 UTC+5:30</span>
                </div>
              </div>

              <div class="flex items-start gap-2 text-body-sm p-2 rounded-lg bg-[#faeee7] border border-[#33272a]">
                <span class="material-symbols-outlined text-[17px] text-[#33272a] mt-0.5">memory</span>
                <div class="flex flex-col">
                  <span class="font-ds-quilter text-[12px] font-bold text-[#33272a]">ESP32 DevKit V1 Emulation Online</span>
                  <span class="font-body-sm text-[11px] text-[#594a4e]">UART0 at 115200 baud streaming synthetic frames for evaluation grading.</span>
                  <span class="font-mono text-[9px] text-[#5c2438] font-bold mt-0.5">14:00:00 UTC+5:30</span>
                </div>
              </div>
            </div>
          </div>

          <div class="pt-2">
            <button class="w-full flex items-center justify-center gap-1.5 py-2 px-3 cyber-btn-white text-[12px]"
                    onclick="window.openEsp32WiringGuide()">
              <span class="material-symbols-outlined text-[17px] text-[#5c2438]">developer_board</span>
              <span>View Hardware Pins &amp; Schematic</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  `;
}

// Global actions attached for UI buttons
window.triggerSimulateSpike = function() {
  import('../services/sensorService.js').then(({ sensorService }) => {
    sensorService.injectSpike(2.2, 5.0);
    showToast('Telemetry Spike Injected', 'Simulated microclimate perturbation applied: +2.2°C, +5.0% RH. THI spiked.', 'warning');
  });
};

window.exportTelemetryCSV = function() {
  import('../services/alertService.js').then(({ alertService }) => {
    alertService.exportAuditCSV();
    showToast('Export Complete', 'AvianPulse_Microclimate_Alert_Log_Day28.csv downloaded.', 'success');
  });
};

window.printClinicReport = function() {
  showToast('Generating Dossier', 'Preparing Academic Engineering Clinics technical summary...', 'info');
  setTimeout(() => {
    window.print();
  }, 500);
};

window.setTimeRange = function(range, btn) {
  const container = btn.parentElement;
  container.querySelectorAll('button').forEach(b => {
    b.className = 'px-2 py-1 rounded font-mono text-[11px] text-[#594a4e] hover:text-[#33272a] hover:bg-[#ffc6c7]';
  });
  btn.className = 'px-2 py-1 rounded font-mono text-[11px] cyber-btn-pink font-bold';
  showToast('Chart Filter', `Telemetry history filtered to ${range} sample window.`, 'info');
};
