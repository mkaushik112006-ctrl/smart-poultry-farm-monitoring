// AvianPulse IoT - Live Monitoring Page
// Cybercore & Paper Texture with Aurine (Luxury Serif) & DS quilter Typography
// Real-time hardware telemetry streaming for DHT22 and HC-SR04 ultrasonic proximity

import { showToast } from '../components/Toast.js';
import { SENSOR_HARDWARE_HEALTH } from '../data/demoData.js';

export function renderMonitoring(state) {
  const { sensor, isPaused, activeFaultState } = state;
  const isLive = sensor.mode === 'live';
  const connState = sensor.connectionState || (isLive ? (sensor.deviceConnected ? 'live' : 'connecting') : 'demo');

  const temp = (sensor.temperature !== null && typeof sensor.temperature === 'number') ? sensor.temperature.toFixed(1) : '--';
  const humid = (sensor.humidity !== null && typeof sensor.humidity === 'number') ? sensor.humidity.toFixed(1) : '--';

  // Distance evaluation
  const distVal = (sensor.distance !== null && typeof sensor.distance === 'number') ? sensor.distance : null;
  const distDisplay = distVal !== null ? `${distVal.toFixed(1)}` : '--';
  const isDistError = distVal === null || sensor.distanceSensorOK === false;
  const distStatus = sensor.distanceStatus || (isDistError ? 'SENSOR ERROR' : (distVal < 7 ? 'CRITICAL' : (distVal <= 15 ? 'WARNING' : 'SAFE')));
  const distMessage = sensor.distanceAlertMessage || (isDistError ? 'Distance Sensor Error' : (distVal < 7 ? 'Object Too Close!' : (distVal <= 15 ? 'Object Detected - Warning Zone' : 'Safe Distance')));
  const distIndicator = sensor.distanceIndicator || (isDistError ? 'yellow' : (distVal < 7 ? 'red' : (distVal <= 15 ? 'yellow' : 'blue')));

  // Distance scale percentage (0cm -> 0%, 30cm+ -> 100%)
  const scalePct = distVal !== null ? Math.min(100, Math.max(3, (distVal / 30) * 100)).toFixed(1) : 0;

  // Temperature and Humidity gauge percentages
  const tempGaugePct = (sensor.temperature !== null && typeof sensor.temperature === 'number')
    ? Math.min(100, Math.max(0, ((sensor.temperature - 20) / 16) * 100)).toFixed(1)
    : 0;
  const humidGaugePct = (sensor.humidity !== null && typeof sensor.humidity === 'number')
    ? Math.min(100, Math.max(0, ((sensor.humidity - 30) / 60) * 100)).toFixed(1)
    : 0;

  return `
    <div class="flex flex-col gap-8 w-full max-w-[1600px] mx-auto">
      
      <!-- Top Action & Interactive Stream Controls (Cyber Glass Card) -->
      <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-6 p-6 sm:p-7 cyber-card-glass cyber-corners">
        <div class="space-y-1">
          <div class="flex items-center gap-2 flex-wrap">
            <h1 class="font-aurine text-[28px] sm:text-[32px] text-[#33272a] font-bold tracking-tight leading-tight">Live Sensor Telemetry &amp; Diagnostics</h1>
            
            <!-- Connection State Pill -->
            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded ${
              connState === 'live' ? 'cyber-badge-mint' :
              connState === 'connecting' ? 'cyber-badge-blush' :
              connState === 'sensor-error' ? 'bg-[#ffc6c7] text-[#5c2438] border border-[#33272a]' :
              connState === 'disconnected' ? 'cyber-badge-berry' :
              'cyber-badge-pink'
            } text-[10px] font-bold tracking-wide uppercase" id="monitoringConnBadge">
              <span class="w-2 h-2 rounded-full ${
                connState === 'live' ? 'bg-[#1d3d23] animate-ping' :
                connState === 'connecting' ? 'bg-[#5c2438] animate-pulse' :
                connState === 'sensor-error' ? 'bg-[#e0a800] animate-pulse' :
                connState === 'disconnected' ? 'bg-[#d93845]' :
                'bg-[#5c2438] animate-pulse'
              }" id="monitoringConnDot"></span>
              <span id="monitoringConnText">${
                connState === 'live' ? `ESP32 LIVE (${sensor.ipAddress || '10.173.146.135'})` :
                connState === 'connecting' ? 'CONNECTING TO ESP32...' :
                connState === 'sensor-error' ? 'SENSOR ERROR // LIVE LINK' :
                connState === 'disconnected' ? 'ESP32 DISCONNECTED' :
                (isPaused ? 'STREAM PAUSED' : 'DATA STREAM ACTIVE')
              }</span>
            </span>

            <!-- Mode Badge -->
            <span class="px-2 py-0.2 rounded ${isLive ? 'cyber-badge-mint' : 'cyber-badge-pink'} text-[9px] uppercase font-mono font-bold" id="monitoringModeBadge">
              ${isLive ? 'LIVE HARDWARE' : 'DEMO DATA'}
            </span>

            <!-- Environment Status Badge from ESP32 -->
            <span class="px-2 py-0.2 rounded ${distStatus === 'CRITICAL' ? 'cyber-badge-berry' : (distStatus === 'WARNING' ? 'cyber-badge-blush' : 'cyber-badge-mint')} text-[9px] uppercase font-mono font-bold" id="monitoringEnvBadge">
              STATUS: ${sensor.status || distStatus}
            </span>
          </div>
          <p class="font-body-md text-[#594a4e]">
            ${isLive 
              ? `Real-time continuous telemetry polled from ESP32 endpoint at http://${sensor.ipAddress || '10.173.146.135'}/data (Rate: ${((state.pollingRateMs || 2500)/1000).toFixed(1)}s)`
              : 'Real-time continuous telemetry stream from Shed 04 ESP32 DevKit V1 nodes (Sub-GHz Demo Mesh)'}
          </p>
        </div>

        <!-- Live Controls with Cybercore Tactile Buttons -->
        <div class="flex items-center gap-2 flex-wrap">
          <!-- Time Range Selector -->
          <div class="inline-flex p-1 bg-[#faeee7] rounded-lg border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a]">
            <button class="px-2.5 py-1 text-[#594a4e] font-mono text-[11px] rounded hover:text-[#33272a] hover:bg-[#ffc6c7] transition-all" onclick="window.setLiveRange('10M', this)">10M</button>
            <button class="px-2.5 py-1 cyber-btn-pink font-mono text-[11px] rounded font-bold" onclick="window.setLiveRange('1H', this)">1H</button>
            <button class="px-2.5 py-1 text-[#594a4e] font-mono text-[11px] rounded hover:text-[#33272a] hover:bg-[#ffc6c7] transition-all" onclick="window.setLiveRange('6H', this)">6H</button>
            <button class="px-2.5 py-1 text-[#594a4e] font-mono text-[11px] rounded hover:text-[#33272a] hover:bg-[#ffc6c7] transition-all" onclick="window.setLiveRange('24H', this)">24H</button>
          </div>

          <!-- Polling Frequency Paper Box -->
          <div class="flex items-center bg-[#faeee7] rounded-lg px-2.5 py-1.5 border-2 border-[#33272a] text-[#33272a] shadow-[2px_2px_0px_#33272a]">
            <span class="material-symbols-outlined text-[17px] text-[#5c2438] mr-1">speed</span>
            <span class="font-mono text-[10px] text-[#594a4e] font-bold mr-1.5">Rate:</span>
            <select class="bg-transparent font-mono text-[11px] font-bold text-[#33272a] focus:outline-none cursor-pointer"
                    onchange="window.changePollingRate(this.value)">
              <option value="1000" ${state.pollingRateMs === 1000 ? 'selected' : ''}>Every 1.0s</option>
              <option value="2000" ${state.pollingRateMs === 2000 ? 'selected' : ''}>Every 2.0s</option>
              <option value="2500" ${state.pollingRateMs === 2500 ? 'selected' : ''}>Every 2.5s (Default)</option>
              <option value="5000" ${state.pollingRateMs === 5000 ? 'selected' : ''}>Every 5.0s</option>
              <option value="10000" ${state.pollingRateMs === 10000 ? 'selected' : ''}>Every 10.0s</option>
            </select>
          </div>

          <!-- Stream Action Buttons -->
          <div class="flex items-center gap-2">
            <button class="inline-flex items-center gap-1 px-3 py-1.5 cyber-btn-white text-[12px]"
                    onclick="window.toggleStreamPause()">
              <span class="material-symbols-outlined text-[17px]">${isPaused ? 'play_arrow' : 'pause'}</span>
              <span>${isPaused ? 'Resume' : 'Pause'}</span>
            </button>
            
            <button class="inline-flex items-center gap-1 px-3 py-1.5 cyber-btn-pink text-[12px]"
                    onclick="${isLive ? 'window.syncTelemetryNow()' : 'window.triggerSimulateSpike()'}">
              <span class="material-symbols-outlined text-[17px]">${isLive ? 'sync' : 'electric_bolt'}</span>
              <span>${isLive ? 'Poll ESP32' : 'Inject Spike'}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- ESP32 Live Hardware Gateway Connection Box -->
      <div class="cyber-card p-5 sm:p-6 bg-[#fffffe] border-2 border-[#33272a] shadow-[4px_4px_0px_#33272a] flex flex-col gap-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#33272a]/15">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-lg bg-[#c3f0ca] border-1.5 border-[#33272a] flex items-center justify-center text-[#1d3d23] shadow-[1px_1px_0px_#33272a]">
              <span class="material-symbols-outlined text-[20px]">router</span>
            </div>
            <div>
              <h3 class="font-aurine text-xl text-[#33272a] font-bold">ESP32 Hardware Connection Settings</h3>
              <p class="font-body-sm text-xs text-[#594a4e]">Configure live ESP32 edge device address, test connectivity, and monitor handshake latency in real-time.</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span class="font-mono text-xs text-[#594a4e]">Last Synced: <b id="liveLastSyncTime" class="text-[#33272a]">${sensor.lastSuccessfulTime || 'Waiting for initial sync...'}</b></span>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <!-- IP Address Input -->
          <div class="md:col-span-5 flex flex-col gap-1.5">
            <label class="font-ds-quilter text-xs text-[#33272a] font-bold uppercase tracking-wider flex items-center justify-between">
              <span>ESP32 IP Address / Host</span>
              <span class="text-[10px] text-[#594a4e] font-mono font-normal">Port 80 HTTP</span>
            </label>
            <input type="text" id="liveEsp32IpInput" value="${sensor.ipAddress || '10.173.146.135'}" 
                   placeholder="10.173.146.135" 
                   class="w-full px-3 py-2 bg-[#faeee7] border-2 border-[#33272a] rounded-lg font-mono text-sm font-bold shadow-[2px_2px_0px_#33272a] focus:outline-none focus:border-[#ff8ba7]"
                   oninput="window.updateEndpointPreview(this.value)">
          </div>

          <!-- Endpoint Preview -->
          <div class="md:col-span-4 flex flex-col gap-1.5">
            <span class="font-ds-quilter text-xs text-[#594a4e] font-bold uppercase tracking-wider">REST API Endpoint Preview</span>
            <div class="px-3 py-2 bg-[#faeee7] border-2 border-[#33272a] rounded-lg font-mono text-xs text-[#33272a] font-bold truncate shadow-[2px_2px_0px_#33272a] flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-[#1d3d23]"></span>
              <span id="liveEndpointPreview">http://${sensor.ipAddress || '10.173.146.135'}/data</span>
            </div>
          </div>

          <!-- Buttons -->
          <div class="md:col-span-3 flex items-center gap-2">
            <button onclick="window.saveLiveEsp32Ip()" 
                    class="flex-1 cyber-btn-pink py-2 px-3 text-xs font-bold font-ds-quilter flex items-center justify-center gap-1.5 shadow-[2px_2px_0px_#33272a] cursor-pointer">
              <span class="material-symbols-outlined text-[16px]">sync</span>
              <span>Connect ESP32</span>
            </button>
            <button id="liveTestConnBtn" onclick="window.testLiveEsp32Connection()" 
                    class="cyber-btn-white py-2 px-3 text-xs font-bold font-ds-quilter flex items-center justify-center gap-1.5 shadow-[2px_2px_0px_#33272a] cursor-pointer"
                    title="Ping the ESP32 /data endpoint directly">
              <span class="material-symbols-outlined text-[16px]">network_ping</span>
              <span>Test Connection</span>
            </button>
          </div>
        </div>

        <!-- Diagnostic Result & CORS Alert (Appears dynamically if CORS or network block occurs) -->
        <div id="liveConnDiagnostics" class="${sensor.isCorsBlocked ? 'flex' : 'hidden'} p-3 rounded-lg bg-[#ffd5d8] border-1.5 border-[#d93845] items-start gap-2.5 text-xs text-[#4a1216]">
          <span class="material-symbols-outlined text-[20px] text-[#d93845] shrink-0 mt-0.5">warning</span>
          <div class="space-y-1">
            <p class="font-bold">Browser CORS Notice:</p>
            <p>Direct browser requests from <code>${typeof window !== 'undefined' ? window.location.origin : 'http://127.0.0.1:5500'}</code> to <code>http://${sensor.ipAddress || '10.173.146.135'}/data</code> may be blocked by browser CORS policy if the ESP32 does not send the <code>Access-Control-Allow-Origin: *</code> header. Either add <code>server.sendHeader("Access-Control-Allow-Origin", "*");</code> to your ESP32 Arduino sketch, or launch the included server bridge with <code>node server.js</code>.</p>
          </div>
        </div>
      </div>

      <!-- Telemetry Gauge Cards (Top Row - 3 wide Cyber Cards) -->
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        
        <!-- Card 1: DHT22 Digital Temperature (Cyber Card) -->
        <div class="cyber-card cyber-corners p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <div class="flex items-center gap-2.5">
                <div class="w-9 h-9 rounded-lg bg-[#ff8ba7] border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a] flex items-center justify-center text-[#33272a]">
                  <span class="material-symbols-outlined text-[20px]">thermostat</span>
                </div>
                <div>
                  <span class="font-ds-quilter text-[14px] text-[#33272a] font-bold block leading-tight">DHT22 Digital Temperature</span>
                  <span class="font-mono text-[10px] text-[#594a4e]">Zone A — Center Brood Area (GPIO 4)</span>
                </div>
              </div>
              <span class="px-2 py-0.2 rounded ${isLive ? 'cyber-badge-mint' : 'cyber-badge-pink'} text-[9px] uppercase font-bold" id="card1Badge">
                ${isLive ? 'LIVE ESP32' : 'DEMO DATA'}
              </span>
            </div>

            <div class="flex items-baseline justify-between mb-3">
              <div>
                <div class="flex items-baseline gap-1">
                  <span class="font-mono text-[36px] text-[#33272a] font-bold" id="liveTempBig">${temp}</span>
                  <span class="font-aurine text-[20px] text-[#5c2438] font-bold">°C</span>
                </div>
                <span class="font-ds-quilter text-[11px] text-[#33272a] font-bold flex items-center gap-1.5 mt-0.5">
                  <span class="w-2 h-2 rounded-full ${
                    sensor.temperature > 32 ? 'bg-[#d93845]' : 'bg-[#c3f0ca]'
                  } border border-[#33272a]"></span>
                  ${
                    sensor.temperature === null ? 'Sensor Disconnected / Offline' :
                    (sensor.temperature > 32 ? 'Heat Stress Threshold Exceeded' : 'Thermal Norm (Comfort Envelope)')
                  }
                </span>
              </div>
              <div class="text-right bg-[#faeee7] px-2.5 py-1 rounded-lg border border-[#33272a]">
                <span class="font-mono text-[9px] text-[#594a4e] uppercase font-bold block">Setpoint</span>
                <span class="font-mono text-[12px] text-[#33272a] font-bold">28.0 °C</span>
              </div>
            </div>

            <!-- Gauge Progress Track -->
            <div class="space-y-1 mb-3 bg-[#faeee7] p-2 rounded-lg border border-[#33272a]">
              <div class="flex justify-between text-[#594a4e] font-mono text-[10px]">
                <span>Span: 20°C – 36°C</span>
                <span class="text-[#33272a] font-bold">${tempGaugePct}% Span</span>
              </div>
              <div class="w-full cyber-gauge-track h-2.5 overflow-hidden">
                <div id="liveTempBar" class="cyber-gauge-fill-pink h-full transition-all duration-700" style="width: ${tempGaugePct}%;"></div>
              </div>
            </div>
          </div>

          <div class="pt-2 flex items-center justify-between text-[#594a4e] font-mono text-[10px] bg-[#faeee7] px-2 py-1 rounded border border-[#33272a]">
            <span class="flex items-center gap-1.5 font-bold text-[#33272a]">
              <span class="w-2 h-2 rounded-full ${sensor.temperature !== null ? 'bg-[#c3f0ca]' : 'bg-[#ff8ba7]'} border border-[#33272a]"></span>
              ${isLive ? 'DHT22 Live Bus Ready' : 'Simulated 1-Wire Frame'}
            </span>
            <span>Target: <b class="text-[#33272a]">24°C – 31°C</b></span>
          </div>
        </div>

        <!-- Card 2: DHT22 Relative Humidity (Cyber Card) -->
        <div class="cyber-card cyber-corners p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <div class="flex items-center gap-2.5">
                <div class="w-9 h-9 rounded-lg bg-[#c3f0ca] border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a] flex items-center justify-center text-[#1d3d23]">
                  <span class="material-symbols-outlined text-[20px]">humidity_percentage</span>
                </div>
                <div>
                  <span class="font-ds-quilter text-[14px] text-[#33272a] font-bold block leading-tight">DHT22 Relative Humidity</span>
                  <span class="font-mono text-[10px] text-[#594a4e]">Capacitive RH Sensing Cell</span>
                </div>
              </div>
              <span class="px-2 py-0.2 rounded ${isLive ? 'cyber-badge-mint' : 'cyber-badge-pink'} text-[9px] uppercase font-bold" id="card2Badge">
                ${isLive ? 'LIVE ESP32' : 'DEMO DATA'}
              </span>
            </div>

            <div class="flex items-baseline justify-between mb-3">
              <div>
                <div class="flex items-baseline gap-1">
                  <span class="font-mono text-[36px] text-[#33272a] font-bold" id="liveHumidBig">${humid}</span>
                  <span class="font-aurine text-[20px] text-[#5c2438] font-bold">% RH</span>
                </div>
                <span class="font-ds-quilter text-[11px] text-[#33272a] font-bold flex items-center gap-1.5 mt-0.5">
                  <span class="w-2 h-2 rounded-full ${
                    sensor.humidity > 75 ? 'bg-[#d93845]' : 'bg-[#c3f0ca]'
                  } border border-[#33272a]"></span>
                  ${
                    sensor.humidity === null ? 'Sensor Disconnected / Offline' :
                    (sensor.humidity > 75 ? 'Wet Litter / Ammonia Risk' : 'Optimal Broiler Envelope')
                  }
                </span>
              </div>
              <div class="text-right bg-[#faeee7] px-2.5 py-1 rounded-lg border border-[#33272a]">
                <span class="font-mono text-[9px] text-[#594a4e] uppercase font-bold block">Target RH</span>
                <span class="font-mono text-[12px] text-[#33272a] font-bold">60.0%</span>
              </div>
            </div>

            <!-- Gauge Progress Track -->
            <div class="space-y-1 mb-3 bg-[#faeee7] p-2 rounded-lg border border-[#33272a]">
              <div class="flex justify-between text-[#594a4e] font-mono text-[10px]">
                <span>Span: 30% – 90% RH</span>
                <span class="text-[#33272a] font-bold">${humidGaugePct}% Span</span>
              </div>
              <div class="w-full cyber-gauge-track h-2.5 overflow-hidden">
                <div id="liveHumidBar" class="cyber-gauge-fill-mint h-full transition-all duration-700" style="width: ${humidGaugePct}%;"></div>
              </div>
            </div>
          </div>

          <div class="pt-2 flex items-center justify-between text-[#594a4e] font-mono text-[10px] bg-[#faeee7] px-2 py-1 rounded border border-[#33272a]">
            <span class="flex items-center gap-1.5 font-bold text-[#33272a]">
              <span class="w-2 h-2 rounded-full ${sensor.humidity !== null ? 'bg-[#c3f0ca]' : 'bg-[#ff8ba7]'} border border-[#33272a]"></span>
              RH Calibrated (±2%)
            </span>
            <span>Target: <b class="text-[#33272a]">50% – 70%</b></span>
          </div>
        </div>

        <!-- Card 3: HC-SR04 Ultrasonic Distance Sensor (Proximity Monitor) -->
        <div class="cyber-card cyber-corners p-6 sm:p-7 flex flex-col justify-between" id="distanceCardRoot">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <div class="flex items-center gap-2.5">
                <div class="w-9 h-9 rounded-lg bg-[#ffc6c7] border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a] flex items-center justify-center text-[#33272a]">
                  <span class="material-symbols-outlined text-[20px]">radar</span>
                </div>
                <div>
                  <span class="font-ds-quilter text-[14px] text-[#33272a] font-bold block leading-tight">HC-SR04 Ultrasonic Distance</span>
                  <span class="font-mono text-[10px] text-[#594a4e]">Zone A Proximity Barrier (Trig 5 / Echo 18)</span>
                </div>
              </div>
              <span class="px-2 py-0.5 rounded text-[10px] font-mono font-bold tracking-wider ${
                distIndicator === 'red' ? 'bg-[#d93845] text-[#fffffe] border border-[#33272a]' :
                distIndicator === 'yellow' ? 'bg-[#e0a800] text-[#33272a] border border-[#33272a]' :
                'bg-[#2563eb] text-[#fffffe] border border-[#33272a]'
              }" id="liveDistanceStatusBadge">
                ${distStatus}
              </span>
            </div>

            <!-- Distance Big Display -->
            <div class="flex items-baseline justify-between mb-3">
              <div>
                <div class="flex items-baseline gap-1">
                  <span class="font-mono text-[38px] text-[#33272a] font-bold leading-none" id="liveDistanceBig">${distDisplay}</span>
                  <span class="font-aurine text-[20px] text-[#5c2438] font-bold" id="liveDistanceUnit">${isDistError ? '' : 'cm'}</span>
                </div>
                <p class="font-ds-quilter text-[12px] font-bold flex items-center gap-1.5 mt-1 text-[#33272a]" id="liveDistanceMessage">
                  <span class="w-2.5 h-2.5 rounded-full ${
                    distIndicator === 'red' ? 'bg-[#d93845] animate-ping' :
                    distIndicator === 'yellow' ? 'bg-[#e0a800]' : 'bg-[#2563eb]'
                  } border border-[#33272a]" id="liveDistanceIndicatorDot"></span>
                  <span>${distMessage}</span>
                </p>
              </div>

              <!-- Buzzer & LED Hardware State Indicators -->
              <div class="flex flex-col items-end gap-1.5">
                <span id="liveBuzzerStatusBadge" class="px-2.5 py-1 rounded-lg border-2 border-[#33272a] font-mono text-[11px] font-bold ${
                  sensor.buzzerON ? 'bg-[#d93845] text-[#fffffe] animate-pulse shadow-[2px_2px_0px_#33272a]' : 'bg-[#faeee7] text-[#594a4e]'
                }">
                  ${sensor.buzzerON ? 'BUZZER: ON' : 'BUZZER: OFF'}
                </span>
                <!-- Hardware LEDs Simulated -->
                <div class="flex items-center gap-1.5 bg-[#faeee7] px-2 py-0.5 rounded border border-[#33272a]">
                  <span class="text-[9px] font-mono text-[#594a4e] font-bold">LEDs:</span>
                  <span id="liveLedRed" class="w-2.5 h-2.5 rounded-full border border-[#33272a] ${distIndicator === 'red' ? 'bg-[#d93845] shadow-[0_0_6px_#d93845]' : 'bg-[#33272a]/20'}" title="Red LED (<7cm)"></span>
                  <span id="liveLedYellow" class="w-2.5 h-2.5 rounded-full border border-[#33272a] ${distIndicator === 'yellow' ? 'bg-[#e0a800] shadow-[0_0_6px_#e0a800]' : 'bg-[#33272a]/20'}" title="Yellow LED (7-15cm / Error)"></span>
                  <span id="liveLedBlue" class="w-2.5 h-2.5 rounded-full border border-[#33272a] ${distIndicator === 'blue' ? 'bg-[#2563eb] shadow-[0_0_6px_#2563eb]' : 'bg-[#33272a]/20'}" title="Blue LED (>15cm)"></span>
                </div>
              </div>
            </div>

            <!-- Visual Distance Scale (0 to 30+ cm) -->
            <div class="space-y-1.5 mb-3 bg-[#faeee7] p-2.5 rounded-xl border border-[#33272a]">
              <div class="flex justify-between text-[#594a4e] font-mono text-[10px]">
                <span>Scale (0 - 30cm)</span>
                <span>Thresholds: <b class="text-[#d93845]">&lt;7cm Crit</b> | <b class="text-[#e0a800]">7-15cm Warn</b> | <b class="text-[#2563eb]">&gt;15cm Safe</b></span>
              </div>
              <div class="w-full h-3.5 bg-[#fffffe] border-1.5 border-[#33272a] rounded-full overflow-hidden relative shadow-inner">
                <!-- Threshold Zone Dividers -->
                <div class="absolute top-0 bottom-0 left-[23.3%] w-[1.5px] bg-[#d93845] z-10" title="7cm Critical Threshold"></div>
                <div class="absolute top-0 bottom-0 left-[50%] w-[1.5px] bg-[#e0a800] z-10" title="15cm Warning Threshold"></div>
                <div id="liveDistanceScaleBar" 
                     class="h-full transition-all duration-500 rounded-full ${
                       distIndicator === 'red' ? 'bg-[#d93845]' :
                       distIndicator === 'yellow' ? 'bg-[#e0a800]' : 'bg-[#2563eb]'
                     }" 
                     style="width: ${scalePct}%;"></div>
              </div>
              <div class="flex justify-between text-[9px] font-mono text-[#594a4e]">
                <span>0cm</span>
                <span class="pl-4">7cm (Alert)</span>
                <span>15cm (Warn)</span>
                <span>30cm+</span>
              </div>
            </div>
          </div>

          <div class="pt-2 flex items-center justify-between text-[#594a4e] font-mono text-[10px] bg-[#faeee7] px-2.5 py-1.5 rounded-lg border border-[#33272a]">
            <span>Proximity: <b class="text-[#33272a]" id="liveDistanceDetectedText">${sensor.chickenDetected ? 'Object In Range' : 'No Object'}</b></span>
            <span>Updated: <b class="text-[#33272a]" id="liveDistanceUpdatedTime">${sensor.lastSuccessfulTime || 'Waiting...'}</b></span>
          </div>
        </div>

      </div>

      <!-- Multi-Sensor Analytical Charts Grid -->
      <div class="space-y-3">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h2 class="font-aurine text-[22px] text-[#33272a] font-bold">Dynamic Telemetry Traces (Live Real-Time Streams)</h2>
            <p class="font-body-sm text-[12px] text-[#594a4e]">
              Continuous telemetry stream recorded directly from physical ESP32 sensor registers. Updated automatically after every poll.
            </p>
          </div>
          <div class="flex items-center gap-3 text-[11px] font-mono text-[#594a4e] flex-wrap bg-[#faeee7] px-3 py-1.5 rounded-lg border border-[#33272a]">
            <span class="inline-flex items-center gap-1 font-bold text-[#33272a]"><span class="w-3 h-1 rounded bg-[#33272a]"></span> Live Stream</span>
            <span class="inline-flex items-center gap-1 font-bold text-[#5c2438]"><span class="w-3 h-0.5 bg-[#5c2438] border-b border-dashed"></span> Setpoint</span>
            <span class="inline-flex items-center gap-1 font-bold text-[#d93845]"><span class="w-3 h-0.5 bg-[#d93845]"></span> Critical Ceiling</span>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
          
          <!-- Chart 1: Real-time Temperature Trace -->
          <div class="cyber-card p-6 sm:p-7 flex flex-col justify-between">
            <div class="flex items-center justify-between mb-2">
              <div>
                <span class="font-ds-quilter text-[14px] text-[#33272a] font-bold block">Temperature Gradient (°C)</span>
                <span class="font-mono text-[10px] text-[#594a4e]">Threshold ceiling: 33.0°C</span>
              </div>
              <span class="px-2 py-0.2 rounded ${isLive ? 'cyber-badge-mint' : 'cyber-badge-pink'} text-[9px] uppercase font-bold" id="chart1Badge">
                ${isLive ? 'LIVE STREAM' : 'DEMO DATA'}
              </span>
            </div>

            <div class="w-full h-48 my-2 relative">
              <svg id="svgChartTemp" class="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 360 160">
                <line stroke="#33272a" stroke-dasharray="2 3" stroke-width="0.75" stroke-opacity="0.2" x1="0" x2="360" y1="20" y2="20"></line>
                <line stroke="#33272a" stroke-dasharray="2 3" stroke-width="0.75" stroke-opacity="0.2" x1="0" x2="360" y1="60" y2="60"></line>
                <line stroke="#33272a" stroke-dasharray="2 3" stroke-width="0.75" stroke-opacity="0.2" x1="0" x2="360" y1="100" y2="100"></line>
                <line stroke="#33272a" stroke-width="1.2" x1="0" x2="360" y1="140" y2="140"></line>
                
                <line stroke="#d93845" stroke-dasharray="4 4" stroke-width="1.5" x1="0" x2="360" y1="24" y2="24"></line>
                <text fill="#d93845" font-family="'Space Mono', monospace" font-size="9" font-weight="700" text-anchor="end" x="355" y="20">Limit 33.0°C</text>
                
                <defs>
                  <linearGradient id="cyberTempGradPink" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stop-color="#ff8ba7" stop-opacity="0.5"></stop>
                    <stop offset="100%" stop-color="#ff8ba7" stop-opacity="0.05"></stop>
                  </linearGradient>
                </defs>
                <path id="liveChartTempArea" d="M0,110 L120,95 L240,82 L360,65 L360,150 L0,150 Z" fill="url(#cyberTempGradPink)"></path>
                <path id="liveChartTempLine" d="M0,110 L120,95 L240,82 L360,65" fill="none" stroke="#33272a" stroke-linecap="round" stroke-width="2.8"></path>
                <circle id="liveChartTempCircle" cx="360" cy="65" fill="#ff8ba7" r="5" stroke="#33272a" stroke-width="2"></circle>
              </svg>
            </div>
            <div class="flex items-center justify-between text-[#594a4e] font-mono text-[10px] pt-1">
              <span>Past Window</span>
              <span class="text-[#33272a] font-bold" id="liveChartTempNowText">Current: ${temp}°C</span>
            </div>
          </div>

          <!-- Chart 2: Relative Humidity Trace -->
          <div class="cyber-card p-6 sm:p-7 flex flex-col justify-between">
            <div class="flex items-center justify-between mb-2">
              <div>
                <span class="font-ds-quilter text-[14px] text-[#33272a] font-bold block">Humidity Variance (% RH)</span>
                <span class="font-mono text-[10px] text-[#594a4e]">Comfort band: 50% – 75% RH</span>
              </div>
              <span class="px-2 py-0.2 rounded ${isLive ? 'cyber-badge-mint' : 'cyber-badge-pink'} text-[9px] uppercase font-bold" id="chart2Badge">
                ${isLive ? 'LIVE STREAM' : 'DEMO DATA'}
              </span>
            </div>

            <div class="w-full h-48 my-2 relative">
              <svg id="svgChartHum" class="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 360 160">
                <rect fill="#c3f0ca" height="90" opacity="0.45" width="360" x="0" y="35" rx="3"></rect>
                <line stroke="#33272a" stroke-dasharray="3 3" stroke-width="0.75" stroke-opacity="0.3" x1="0" x2="360" y1="35" y2="35"></line>
                <text fill="#33272a" font-family="'Space Mono', monospace" font-size="8" font-weight="700" text-anchor="end" x="355" y="31">Upper 75%</text>
                <line stroke="#33272a" stroke-dasharray="3 3" stroke-width="0.75" stroke-opacity="0.3" x1="0" x2="360" y1="125" y2="125"></line>
                <text fill="#33272a" font-family="'Space Mono', monospace" font-size="8" font-weight="700" text-anchor="end" x="355" y="137">Lower 50%</text>
                
                <defs>
                  <linearGradient id="cyberHumidGradMint" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stop-color="#c3f0ca" stop-opacity="0.5"></stop>
                    <stop offset="100%" stop-color="#c3f0ca" stop-opacity="0.05"></stop>
                  </linearGradient>
                </defs>
                <path id="liveChartHumArea" d="M0,85 L120,80 L240,75 L360,82 L360,150 L0,150 Z" fill="url(#cyberHumidGradMint)"></path>
                <path id="liveChartHumLine" d="M0,85 L120,80 L240,75 L360,82" fill="none" stroke="#33272a" stroke-linecap="round" stroke-width="2.8"></path>
                <circle id="liveChartHumCircle" cx="360" cy="82" fill="#c3f0ca" r="5" stroke="#33272a" stroke-width="2"></circle>
              </svg>
            </div>
            <div class="flex items-center justify-between text-[#594a4e] font-mono text-[10px] pt-1">
              <span>Past Window</span>
              <span class="text-[#33272a] font-bold" id="liveChartHumNowText">Current: ${humid}%</span>
            </div>
          </div>

          <!-- Chart 3: Ultrasonic Proximity Stream -->
          <div class="cyber-card p-6 sm:p-7 flex flex-col justify-between">
            <div class="flex items-center justify-between mb-2">
              <div>
                <span class="font-ds-quilter text-[14px] text-[#33272a] font-bold block">Ultrasonic Distance Stream (cm)</span>
                <span class="font-mono text-[10px] text-[#594a4e]">Critical barrier (&lt;7cm) / Warning (&le;15cm)</span>
              </div>
              <span class="px-2 py-0.2 rounded ${isLive ? 'cyber-badge-mint' : 'cyber-badge-pink'} text-[9px] uppercase font-bold" id="chart3Badge">
                ${isLive ? 'LIVE STREAM' : 'DEMO DATA'}
              </span>
            </div>

            <div class="w-full h-48 my-2 relative">
              <svg id="svgChartDist" class="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 360 160">
                <line stroke="#33272a" stroke-dasharray="2 3" stroke-width="0.75" stroke-opacity="0.2" x1="0" x2="360" y1="40" y2="40"></line>
                <line stroke="#33272a" stroke-dasharray="2 3" stroke-width="0.75" stroke-opacity="0.2" x1="0" x2="360" y1="80" y2="80"></line>
                <line stroke="#33272a" stroke-dasharray="2 3" stroke-width="0.75" stroke-opacity="0.2" x1="0" x2="360" y1="120" y2="120"></line>
                <line stroke="#33272a" stroke-width="1.2" x1="0" x2="360" y1="140" y2="140"></line>
                
                <!-- 7cm Critical Threshold line -->
                <line stroke="#d93845" stroke-dasharray="4 4" stroke-width="1.5" x1="0" x2="360" y1="112" y2="112"></line>
                <text fill="#d93845" font-family="'Space Mono', monospace" font-size="8" font-weight="700" text-anchor="end" x="355" y="108">Critical 7cm</text>
                
                <defs>
                  <linearGradient id="cyberDistGradBlue" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stop-color="#2563eb" stop-opacity="0.4"></stop>
                    <stop offset="100%" stop-color="#2563eb" stop-opacity="0.05"></stop>
                  </linearGradient>
                </defs>
                <path id="liveChartDistArea" d="M0,50 L120,60 L240,70 L360,88 L360,150 L0,150 Z" fill="url(#cyberDistGradBlue)"></path>
                <path id="liveChartDistLine" d="M0,50 L120,60 L240,70 L360,88" fill="none" stroke="#2563eb" stroke-linecap="round" stroke-width="2.8"></path>
                <circle id="liveChartDistCircle" cx="360" cy="88" fill="#2563eb" r="5" stroke="#33272a" stroke-width="2"></circle>
              </svg>
            </div>
            <div class="flex items-center justify-between text-[#594a4e] font-mono text-[10px] pt-1">
              <span>Past Window</span>
              <span class="text-[#33272a] font-bold" id="liveChartDistNowText">Current: ${distDisplay} cm</span>
            </div>
          </div>

        </div>
      </div>

      <!-- Hardware Health Matrix Table in Cyber Card -->
      <div class="cyber-card p-6 sm:p-7 flex flex-col gap-4">
        <div class="flex items-center justify-between flex-wrap gap-2 pb-2 border-b-2 border-[#33272a]">
          <div>
            <h3 class="font-aurine text-[20px] text-[#33272a] font-bold">Physical Sensor Hardware Bus &amp; Signal Health</h3>
            <p class="font-body-sm text-[12px] text-[#594a4e]">
              Real hardware telemetry register verification from ESP32 edge controller at ${sensor.ipAddress || '10.173.146.135'}.
            </p>
          </div>
          <span class="px-2 py-0.2 rounded ${isLive ? 'cyber-badge-mint' : 'cyber-badge-pink'} text-[9px] uppercase font-bold">
            ${isLive ? 'LIVE HARDWARE' : 'DEMO DATA'}
          </span>
        </div>

        <div class="overflow-x-auto rounded-lg border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a]">
          <table class="w-full text-left font-mono text-[11px]">
            <thead class="bg-[#faeee7] text-[#33272a] uppercase tracking-wider border-b-2 border-[#33272a]">
              <tr>
                <th class="py-2 px-3 font-bold">Device / Pin</th>
                <th class="py-2 px-3 font-bold">Bus Protocol</th>
                <th class="py-2 px-3 font-bold">Status</th>
                <th class="py-2 px-3 font-bold">Actuator State</th>
                <th class="py-2 px-3 font-bold">Voltage Rail</th>
                <th class="py-2 px-3 font-bold">Live Sensor Value</th>
                <th class="py-2 px-3 font-bold">Last Valid Frame</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#33272a]/20 bg-[#fffffe]">
              <!-- Row 1: DHT22 -->
              <tr class="hover:bg-[#f2dfd5] transition-colors">
                <td class="py-2 px-3 font-ds-quilter font-bold text-[#33272a]">
                  DHT22 Temp &amp; RH <span class="text-[#594a4e] font-mono text-[10px]">(GPIO 4)</span>
                </td>
                <td class="py-2 px-3 text-[#594a4e]">1-Wire Bit-bang</td>
                <td class="py-2 px-3">
                  <span class="inline-flex items-center gap-1 px-2 py-0.2 rounded text-[10px] font-bold ${
                    sensor.temperature !== null ? 'bg-[#c3f0ca] text-[#1d3d23] border border-[#33272a]' : 'bg-[#ffc6c7] text-[#d93845] border border-[#d93845]'
                  }">
                    <span class="w-1.5 h-1.5 rounded-full ${sensor.temperature !== null ? 'bg-[#1d3d23]' : 'bg-[#d93845]'}"></span>
                    ${sensor.temperature !== null ? 'NOMINAL' : 'WAITING'}
                  </span>
                </td>
                <td class="py-2 px-3 text-[#594a4e]">Passive Sensor</td>
                <td class="py-2 px-3 text-[#594a4e]">3.28 V</td>
                <td class="py-2 px-3 text-[#594a4e] font-bold">${temp}°C / ${humid}% RH</td>
                <td class="py-2 px-3 text-[#594a4e] font-sans">${sensor.lastSuccessfulTime || 'Waiting...'}</td>
              </tr>

              <!-- Row 2: HC-SR04 -->
              <tr class="hover:bg-[#f2dfd5] transition-colors">
                <td class="py-2 px-3 font-ds-quilter font-bold text-[#33272a]">
                  HC-SR04 Ultrasonic <span class="text-[#594a4e] font-mono text-[10px]">(Trig 5 / Echo 18)</span>
                </td>
                <td class="py-2 px-3 text-[#594a4e]">Digital Pulse I/O</td>
                <td class="py-2 px-3">
                  <span class="inline-flex items-center gap-1 px-2 py-0.2 rounded text-[10px] font-bold ${
                    isDistError ? 'bg-[#ffc6c7] text-[#5c2438] border border-[#33272a]' : 'bg-[#c3f0ca] text-[#1d3d23] border border-[#33272a]'
                  }">
                    <span class="w-1.5 h-1.5 rounded-full ${isDistError ? 'bg-[#5c2438]' : 'bg-[#1d3d23]'}"></span>
                    ${distStatus}
                  </span>
                </td>
                <td class="py-2 px-3 font-bold ${sensor.buzzerON ? 'text-[#d93845]' : 'text-[#1d3d23]'}">
                  Buzzer: ${sensor.buzzerON ? 'ACTIVE (ON)' : 'OFF'}
                </td>
                <td class="py-2 px-3 text-[#594a4e]">4.98 V (Divider to 3.3V)</td>
                <td class="py-2 px-3 text-[#594a4e] font-bold">${distDisplay} cm</td>
                <td class="py-2 px-3 text-[#594a4e] font-sans">${sensor.lastSuccessfulTime || 'Waiting...'}</td>
              </tr>

              <!-- Row 3: ESP32 Edge Gateway Controller -->
              <tr class="hover:bg-[#f2dfd5] transition-colors">
                <td class="py-2 px-3 font-ds-quilter font-bold text-[#33272a]">
                  ESP32 DevKit V1 <span class="text-[#594a4e] font-mono text-[10px]">(${sensor.ipAddress || '10.173.146.135'})</span>
                </td>
                <td class="py-2 px-3 text-[#594a4e]">HTTP / REST JSON</td>
                <td class="py-2 px-3">
                  <span class="inline-flex items-center gap-1 px-2 py-0.2 rounded text-[10px] font-bold ${
                    connState === 'live' ? 'bg-[#c3f0ca] text-[#1d3d23] border border-[#33272a]' :
                    connState === 'connecting' ? 'bg-[#faeee7] text-[#594a4e] border border-[#33272a]' :
                    connState === 'sensor-error' ? 'bg-[#e0a800] text-[#33272a] border border-[#33272a]' :
                    'bg-[#ffc6c7] text-[#d93845] border border-[#d93845]'
                  }">
                    <span class="w-1.5 h-1.5 rounded-full ${connState === 'live' ? 'bg-[#1d3d23]' : 'bg-[#5c2438]'}"></span>
                    ${connState.toUpperCase()}
                  </span>
                </td>
                <td class="py-2 px-3 font-bold text-[#33272a]">${sensor.latencyMs ? `${sensor.latencyMs}ms` : 'Polling'}</td>
                <td class="py-2 px-3 text-[#594a4e]">3.30 V LDO</td>
                <td class="py-2 px-3 text-[#594a4e] font-mono text-[10px]">/data (HTTP 200)</td>
                <td class="py-2 px-3 text-[#594a4e] font-sans">${sensor.lastSuccessfulTime || 'Waiting...'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  `;
}

// Window Event Handlers for Live Monitoring Page
window.updateEndpointPreview = function(ip) {
  const preview = document.getElementById('liveEndpointPreview');
  if (preview) {
    const clean = (ip || '').replace(/^https?:\/\//i, '').replace(/\/.*$/, '').replace(/:80$/, '').trim();
    preview.innerText = `http://${clean || '10.173.146.135'}/data`;
  }
};

window.saveLiveEsp32Ip = function() {
  const input = document.getElementById('liveEsp32IpInput');
  const ip = input ? input.value.trim() : '10.173.146.135';
  import('../services/sensorService.js').then(({ sensorService }) => {
    const cleanHost = sensorService.setEsp32Host(ip);
    showToast('Connecting to ESP32...', `Target set to http://${cleanHost}/data. Polling now...`, 'info');
  });
};

window.testLiveEsp32Connection = function() {
  const btn = document.getElementById('liveTestConnBtn');
  const input = document.getElementById('liveEsp32IpInput');
  const host = input ? input.value.trim() : '10.173.146.135';

  if (btn) {
    btn.innerHTML = '<span class="material-symbols-outlined text-[16px] animate-spin">sync</span> Testing...';
    btn.classList.add('opacity-75', 'pointer-events-none');
  }

  import('../services/sensorService.js').then(({ sensorService }) => {
    sensorService.testConnection(host).then(res => {
      const diagEl = document.getElementById('liveConnDiagnostics');
      if (res.ok) {
        showToast('Connection Succeeded!', `ESP32 at ${res.host} responded in ${res.latencyMs}ms (HTTP 200).`, 'success');
        if (diagEl) diagEl.classList.add('hidden');
        sensorService.ingestLivePayload(res.data, res.latencyMs, 'direct');
      } else {
        if (res.isCors) {
          showToast('CORS Block Detected', `Browser blocked direct fetch. See diagnostic banner above.`, 'warning');
          if (diagEl) diagEl.classList.remove('hidden');
        } else {
          showToast('Connection Failed', `Error: ${res.error || 'Device unreachable'}`, 'error');
        }
      }
    }).finally(() => {
      if (btn) {
        btn.innerHTML = '<span class="material-symbols-outlined text-[16px]">network_ping</span> Test Connection';
        btn.classList.remove('opacity-75', 'pointer-events-none');
      }
    });
  });
};

window.setLiveRange = function(range, btn) {
  const container = btn.parentElement;
  container.querySelectorAll('button').forEach(b => {
    b.className = 'px-2.5 py-1 text-[#594a4e] font-mono text-[11px] rounded hover:text-[#33272a] hover:bg-[#ffc6c7] transition-all';
  });
  btn.className = 'px-2.5 py-1 cyber-btn-pink font-mono text-[11px] rounded font-bold';
  showToast('Live Range Updated', `Trace viewport set to ${range}.`, 'info');
};

window.changePollingRate = function(rateMs) {
  import('../services/sensorService.js').then(({ sensorService }) => {
    sensorService.setPollingRate(parseInt(rateMs, 10));
    showToast('Polling Rate Changed', `ESP32 polling rate updated to ${parseInt(rateMs, 10) / 1000}s.`, 'success');
  });
};

window.toggleStreamPause = function() {
  import('../services/sensorService.js').then(({ sensorService }) => {
    const isPaused = sensorService.togglePause();
    showToast(isPaused ? 'Stream Paused' : 'Stream Resumed', isPaused ? 'Sensor telemetry ingestion halted.' : 'Resuming telemetry frames.', isPaused ? 'warning' : 'success');
  });
};
