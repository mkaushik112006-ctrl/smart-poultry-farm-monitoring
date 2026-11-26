// AvianPulse IoT - Settings & ESP32 Configuration Page
// Comprehensive system, hardware connection, calibration, and integration controls
// Palette: Background #faeee7 | Headline & Stroke #33272a | Paragraph #594a4e
// Highlight #ff8ba7 | Secondary #ffc6c7 | Tertiary #c3f0ca | Mulled Berry #5c2438 | Petal Beige #f2dfd5

import { showToast } from '../components/Toast.js';
import { openEsp32WiringGuide } from '../components/Modal.js';
import { appConfig } from '../data/config.js';
import { sensorService } from '../services/sensorService.js';

export function renderSettingsPage(arg1 = {}, arg2 = {}) {
  const telemetry = arg1.sensor ? arg1.sensor : (arg1 || {});
  const config = appConfig.get();
  const isLive = config.mode === 'live';
  const isDemo = !isLive;
  const currentHost = config.esp32Host || '10.173.146.135';

  return `
    <div class="flex flex-col gap-8 w-full max-w-[1600px] mx-auto">
      
      <!-- Page Header -->
      <div class="cyber-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div class="flex flex-col gap-2">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="cyber-badge-pink px-2.5 py-0.5 text-xs font-bold flex items-center gap-1.5">
              <span class="material-symbols-outlined text-[15px]">tune</span>
              System Configuration
            </span>
            <span class="font-ds-quilter text-xs text-[#594a4e] font-bold">B.Tech Engineering Clinics</span>
            <span class="px-2 py-0.2 rounded ${isLive ? 'cyber-badge-mint' : 'cyber-badge-pink'} text-[9px] uppercase font-mono font-bold">
              ${isLive ? 'LIVE ESP32' : 'DEMO MODE'}
            </span>
          </div>
          <h1 class="font-aurine text-3xl sm:text-4xl text-[#33272a] font-bold tracking-tight">
            Settings &amp; ESP32 Hardware Bridge
          </h1>
          <p class="font-body-md text-sm text-[#594a4e] max-w-3xl leading-relaxed">
            Configure central ESP32 device address, polling interval cadence, live vs demo modes, CORS handling proxies, and hardware sensor calibration offsets.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3 self-start md:self-auto shrink-0">
          <button onclick="window.openWiringModal()"
                  class="cyber-btn-white px-4 py-2 text-xs font-semibold flex items-center gap-1.5">
            <span class="material-symbols-outlined text-[16px]">developer_board</span>
            View Pinout &amp; Code
          </button>
          <button onclick="window.saveSettings()"
                  class="cyber-btn-pink px-5 py-2 text-xs font-bold flex items-center gap-1.5">
            <span class="material-symbols-outlined text-[16px]">save</span>
            Save Preferences
          </button>
        </div>
      </div>

      <!-- Mode & Telemetry Ingestion Gateway Status (3 Cards) -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Operating Mode Card -->
        <div class="cyber-card p-6 flex flex-col justify-between gap-5">
          <div>
            <div class="flex items-center justify-between mb-3">
              <span class="font-ds-quilter text-xs text-[#594a4e] font-bold uppercase tracking-wider">Operational Mode</span>
              <span class="cyber-badge-mint px-2.5 py-0.5 text-xs font-bold flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full ${isDemo ? 'bg-[#5c2438] animate-pulse' : 'bg-[#1d3d23] animate-ping'}"></span>
                ${isDemo ? 'DEMO SIMULATION' : 'ESP32 LIVE'}
              </span>
            </div>
            <h3 class="font-aurine text-xl font-bold text-[#33272a]">Data Ingestion Mode</h3>
            <p class="font-body-sm text-xs text-[#594a4e] mt-1 leading-relaxed">
              Switch between physical ESP32 telemetry (strictly real data, never fake) and demo simulation.
            </p>
            
            <div class="mt-5 space-y-3">
              <label class="flex items-center justify-between p-3.5 rounded-xl border-1.5 ${isLive ? 'border-[#33272a] bg-[#c3f0ca]/40 shadow-[2px_2px_0px_#33272a]' : 'border-[#33272a]/20 bg-[#faeee7] hover:bg-[#c3f0ca]/20'} cursor-pointer transition-all">
                <div class="flex items-center gap-3">
                  <input type="radio" name="opMode" value="live" ${isLive ? 'checked' : ''} onchange="window.handleModeChange('live')" class="accent-[#ff8ba7] w-4 h-4">
                  <div>
                    <p class="font-ds-quilter text-xs font-bold text-[#33272a]">Live ESP32 Hardware</p>
                    <p class="font-body-sm text-[11px] text-[#594a4e]">Queries http://${currentHost}/data</p>
                  </div>
                </div>
                <span class="material-symbols-outlined text-[#1d3d23] text-[20px]">router</span>
              </label>

              <label class="flex items-center justify-between p-3.5 rounded-xl border-1.5 ${isDemo ? 'border-[#33272a] bg-[#ffc6c7]/40 shadow-[2px_2px_0px_#33272a]' : 'border-[#33272a]/20 bg-[#faeee7] hover:bg-[#ffc6c7]/20'} cursor-pointer transition-all">
                <div class="flex items-center gap-3">
                  <input type="radio" name="opMode" value="demo" ${isDemo ? 'checked' : ''} onchange="window.handleModeChange('demo')" class="accent-[#ff8ba7] w-4 h-4">
                  <div>
                    <p class="font-ds-quilter text-xs font-bold text-[#33272a]">Demo Emulation Mode</p>
                    <p class="font-body-sm text-[11px] text-[#594a4e]">FreeRTOS mathematical micro-drift</p>
                  </div>
                </div>
                <span class="material-symbols-outlined text-[#33272a] text-[20px]">smart_toy</span>
              </label>
            </div>
          </div>

          <div class="pt-3 border-t border-[#33272a]/15 flex items-center justify-between text-xs font-mono text-[#594a4e]">
            <span>Active Target:</span>
            <code class="font-bold text-[#33272a] bg-[#faeee7] px-2 py-0.5 rounded border border-[#33272a]">
              ${isLive ? `http://${currentHost}/data` : 'Synthetic FreeRTOS Loop'}
            </code>
          </div>
        </div>

        <!-- Telemetry Polling Rate & Cadence -->
        <div class="cyber-card p-6 flex flex-col justify-between gap-5">
          <div>
            <div class="flex items-center justify-between mb-3">
              <span class="font-ds-quilter text-xs text-[#594a4e] font-bold uppercase tracking-wider">Sampling &amp; Cadence</span>
              <span class="material-symbols-outlined text-[#33272a] text-[22px]">timer</span>
            </div>
            <h3 class="font-aurine text-xl font-bold text-[#33272a]">Polling Frequency</h3>
            <p class="font-body-sm text-xs text-[#594a4e] mt-1 leading-relaxed">
              Auto-refresh cadence for fetching fresh sensor registers from the ESP32 node.
            </p>

            <div class="mt-5 space-y-4">
              <div>
                <label class="block font-ds-quilter text-xs text-[#33272a] font-bold uppercase tracking-wider mb-1.5">
                  Telemetry Refresh Interval
                </label>
                <select id="telemetryIntervalSelect" class="w-full">
                  <option value="1000" ${config.pollingIntervalMs === 1000 ? 'selected' : ''}>Every 1.0 second (Real-Time — Recommended)</option>
                  <option value="2000" ${config.pollingIntervalMs === 2000 ? 'selected' : ''}>Every 2.0 seconds (Fast)</option>
                  <option value="2500" ${config.pollingIntervalMs === 2500 ? 'selected' : ''}>Every 2.5 seconds (Standard)</option>
                  <option value="3000" ${config.pollingIntervalMs === 3000 ? 'selected' : ''}>Every 3.0 seconds (Balanced)</option>
                  <option value="5000" ${config.pollingIntervalMs === 5000 ? 'selected' : ''}>Every 5.0 seconds (Low Power)</option>
                  <option value="10000" ${config.pollingIntervalMs === 10000 ? 'selected' : ''}>Every 10.0 seconds</option>
                </select>
              </div>

              <div>
                <label class="block font-ds-quilter text-xs text-[#33272a] font-bold uppercase tracking-wider mb-1.5">
                  Network Transport Method
                </label>
                <select id="transportSelect" class="w-full font-mono text-xs">
                  <option value="auto" ${config.transport === 'auto' ? 'selected' : ''}>Auto Dual-Mode (Direct + Proxy Fallback — Recommended)</option>
                  <option value="direct" ${config.transport === 'direct' ? 'selected' : ''}>Direct Browser Fetch (Fastest, ESP32 CORS Enabled)</option>
                  <option value="proxy" ${config.transport === 'proxy' ? 'selected' : ''}>Backend Proxy (Routes via local Node.js server)</option>
                </select>
                <p class="text-[10px] text-[#594a4e] mt-1 leading-tight">
                  Auto mode queries <code>http://${currentHost}/data</code> directly and automatically uses the proxy if needed.
                </p>
              </div>
            </div>
          </div>

          <div class="pt-3 border-t border-[#33272a]/15 flex items-center justify-between text-xs font-mono text-[#594a4e]">
            <span>Watchdog Stale Limit:</span>
            <span class="font-bold text-[#33272a]">7.0s / Disconnect: 15.0s</span>
          </div>
        </div>

        <!-- ESP32 Device Probe & Diagnostic Ping -->
        <div class="cyber-card p-6 flex flex-col justify-between gap-5">
          <div>
            <div class="flex items-center justify-between mb-3">
              <span class="font-ds-quilter text-xs text-[#594a4e] font-bold uppercase tracking-wider">Device Connectivity Probe</span>
              <span class="material-symbols-outlined text-[#ff8ba7] text-[22px]">wifi_check</span>
            </div>
            <h3 class="font-aurine text-xl font-bold text-[#33272a]">ESP32 Node Status</h3>
            <p class="font-body-sm text-xs text-[#594a4e] mt-1 leading-relaxed">
              Verify real ESP32 reachability and measure HTTP request round-trip time.
            </p>

            <div class="mt-5 p-4 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] space-y-2.5 text-xs font-mono shadow-[2px_2px_0px_#33272a]">
              <div class="flex items-center justify-between">
                <span class="text-[#594a4e]">ESP32 Host:</span>
                <span class="text-[#33272a] font-bold" id="probeHostDisplay">${currentHost}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-[#594a4e]">Endpoint:</span>
                <span class="text-[#33272a] font-bold">${config.esp32DataEndpoint || '/data'}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-[#594a4e]">State:</span>
                <span class="font-bold ${telemetry.deviceConnected ? 'text-[#1d3d23]' : 'text-[#5c2438]'}">
                  ${telemetry.connectionState ? telemetry.connectionState.toUpperCase() : 'CHECKING...'}
                </span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-[#594a4e]">Last Latency:</span>
                <span class="text-[#33272a] font-bold" id="probeLatencyDisplay">
                  ${telemetry.latencyMs ? telemetry.latencyMs + ' ms' : '< 300 ms'}
                </span>
              </div>
            </div>
          </div>

          <button onclick="window.testGatewayEndpoint()"
                  id="pingEsp32Btn"
                  class="cyber-btn-pink w-full py-2.5 px-4 text-xs font-bold flex items-center justify-center gap-2">
            <span class="material-symbols-outlined text-[18px]">network_ping</span>
            Ping ESP32 Device Now
          </button>
        </div>

      </div>

      <!-- Centralized ESP32 Hardware Endpoint Configuration -->
      <div class="cyber-card p-6 sm:p-8 flex flex-col gap-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#33272a]/15">
          <div>
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-[#ff8ba7] text-[22px]">dns</span>
              <h2 class="font-aurine text-2xl text-[#33272a] font-bold">Centralized ESP32 Hardware Configuration</h2>
            </div>
            <p class="font-body-sm text-xs text-[#594a4e] mt-0.5">
              Specify the IP address and HTTP endpoints for your ESP32 board. Changes take effect immediately without page reload.
            </p>
          </div>
          <button onclick="window.restoreDefaultConfig()"
                  class="text-[#5c2438] hover:text-[#d93845] font-ds-quilter text-xs font-bold inline-flex items-center gap-1 transition-colors self-start sm:self-auto">
            <span class="material-symbols-outlined text-[16px]">restart_alt</span>
            Reset to Default (10.173.146.135)
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div>
            <label class="block font-ds-quilter text-xs text-[#33272a] font-bold uppercase tracking-wider mb-1.5">
              ESP32 IP Address / Host
            </label>
            <input type="text" id="esp32HostInput" value="${currentHost}" placeholder="10.173.146.135" class="w-full font-mono font-bold">
            <p class="text-[11px] text-[#594a4e] mt-1">Default address: <code>10.173.146.135</code></p>
          </div>

          <div>
            <label class="block font-ds-quilter text-xs text-[#33272a] font-bold uppercase tracking-wider mb-1.5">
              ESP32 JSON Data Endpoint
            </label>
            <input type="text" id="esp32EndpointInput" value="${config.esp32DataEndpoint || '/data'}" placeholder="/data" class="w-full font-mono font-bold">
            <p class="text-[11px] text-[#594a4e] mt-1">Endpoint confirmed: <code>/data</code> returns JSON telemetry</p>
          </div>

          <div>
            <label class="block font-ds-quilter text-xs text-[#33272a] font-bold uppercase tracking-wider mb-1.5">
              ESP32 Port
            </label>
            <input type="number" id="esp32PortInput" value="${config.esp32Port || 80}" class="w-full font-mono font-bold">
            <p class="text-[11px] text-[#594a4e] mt-1">Standard HTTP port: <code>80</code></p>
          </div>
        </div>

        <!-- CORS Architectural Advisory Banner -->
        <div class="p-4 rounded-xl bg-[#faeee7] border border-[#33272a] flex items-start gap-3">
          <span class="material-symbols-outlined text-[20px] text-[#5c2438] shrink-0 mt-0.5">security</span>
          <div class="text-xs text-[#594a4e] space-y-1">
            <p class="font-bold text-[#33272a] font-ds-quilter">
              Browser CORS Advisory &amp; Architecture:
            </p>
            <p>
              The ESP32 web server does not send the <code>Access-Control-Allow-Origin: *</code> header by default. The dashboard uses the local Node proxy (<code>/api/esp32/proxy</code>) which fetches the JSON and attaches CORS headers. If you wish to use Direct Fetch without the Node proxy, add this single line to your ESP32 Arduino firmware before sending data:
            </p>
            <pre class="bg-[#fffffe] p-2 rounded border border-[#33272a]/30 font-mono text-[11px] text-[#33272a] overflow-x-auto">server.sendHeader("Access-Control-Allow-Origin", "*");
server.send(200, "application/json", jsonResponse);</pre>
          </div>
        </div>
      </div>

      <!-- Sensor Calibration Offsets Card -->
      <div class="cyber-card p-6 sm:p-8 flex flex-col gap-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#33272a]/15">
          <div>
            <h2 class="font-aurine text-2xl text-[#33272a] font-bold">Sensor Hardware Calibration</h2>
            <p class="font-body-sm text-xs text-[#594a4e] mt-0.5">
              Apply software trimming offsets to compensate for sensor lead resistance, component tolerance, and physical enclosure dimensions.
            </p>
          </div>
          <button onclick="window.resetCalibrationOffsets()"
                  class="text-[#5c2438] hover:text-[#d93845] font-ds-quilter text-xs font-bold inline-flex items-center gap-1 transition-colors self-start sm:self-auto">
            <span class="material-symbols-outlined text-[16px]">restart_alt</span>
            Reset Offsets to 0
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          
          <!-- Temp Offset -->
          <div class="p-5 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] shadow-[2px_2px_0px_#33272a] flex flex-col justify-between gap-3">
            <div class="flex items-center justify-between">
              <span class="font-ds-quilter text-xs font-bold text-[#33272a]">DHT22 Temp Offset</span>
              <span class="material-symbols-outlined text-[#ff8ba7] text-[20px]">thermostat</span>
            </div>
            <p class="text-[11px] text-[#594a4e]">Trim value in °C (±5.0°C)</p>
            <div class="flex items-center gap-2">
              <input type="number" id="calTempOffset" step="0.1" value="${config.tempOffset || 0.0}" class="w-full text-center font-mono font-bold">
              <span class="font-mono text-xs text-[#594a4e] font-bold">°C</span>
            </div>
          </div>

          <!-- Humidity Offset -->
          <div class="p-5 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] shadow-[2px_2px_0px_#33272a] flex flex-col justify-between gap-3">
            <div class="flex items-center justify-between">
              <span class="font-ds-quilter text-xs font-bold text-[#33272a]">DHT22 RH Offset</span>
              <span class="material-symbols-outlined text-[#5c2438] text-[20px]">humidity_percentage</span>
            </div>
            <p class="text-[11px] text-[#594a4e]">Trim value in % (±10.0%)</p>
            <div class="flex items-center gap-2">
              <input type="number" id="calHumidityOffset" step="0.5" value="${config.humidityOffset || 0.0}" class="w-full text-center font-mono font-bold">
              <span class="font-mono text-xs text-[#594a4e] font-bold">%</span>
            </div>
          </div>

          <!-- Water Tank Depth -->
          <div class="p-5 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] shadow-[2px_2px_0px_#33272a] flex flex-col justify-between gap-3">
            <div class="flex items-center justify-between">
              <span class="font-ds-quilter text-xs font-bold text-[#33272a]">Water Tank Height</span>
              <span class="material-symbols-outlined text-[#ff8ba7] text-[20px]">water_full</span>
            </div>
            <p class="text-[11px] text-[#594a4e]">Total reservoir depth (cm)</p>
            <div class="flex items-center gap-2">
              <input type="number" id="calTankDepth" step="1" value="${config.waterTankHeightCm || 120}" class="w-full text-center font-mono font-bold">
              <span class="font-mono text-xs text-[#594a4e] font-bold">cm</span>
            </div>
          </div>

          <!-- Feed Silo Height -->
          <div class="p-5 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] shadow-[2px_2px_0px_#33272a] flex flex-col justify-between gap-3">
            <div class="flex items-center justify-between">
              <span class="font-ds-quilter text-xs font-bold text-[#33272a]">Feed Silo Height</span>
              <span class="material-symbols-outlined text-[#33272a] text-[20px]">inventory_2</span>
            </div>
            <p class="text-[11px] text-[#594a4e]">Total silo height (cm)</p>
            <div class="flex items-center gap-2">
              <input type="number" id="calSiloHeight" step="1" value="${config.feedSiloHeightCm || 200}" class="w-full text-center font-mono font-bold">
              <span class="font-mono text-xs text-[#594a4e] font-bold">cm</span>
            </div>
          </div>

        </div>
      </div>

      <!-- Export Configuration & Hardware Verification -->
      <div class="cyber-card p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#fffffe]">
        <div>
          <h4 class="font-aurine text-xl font-bold text-[#33272a]">Export Hardware Configuration Header</h4>
          <p class="font-body-sm text-xs text-[#594a4e] mt-1 leading-relaxed">
            Download a C++ <code>config.h</code> file pre-configured with ESP32 pins, host address, and sample intervals for Arduino IDE.
          </p>
        </div>
        <div class="flex items-center gap-3 flex-wrap shrink-0">
          <button onclick="window.downloadConfigHeader()"
                  class="cyber-btn-white px-4 py-2 text-xs font-bold flex items-center gap-1.5">
            <span class="material-symbols-outlined text-[17px]">code</span>
            Download config.h
          </button>
          <button onclick="window.openWiringModal()"
                  class="cyber-btn-pink px-5 py-2 text-xs font-bold flex items-center gap-1.5">
            <span class="material-symbols-outlined text-[17px]">menu_book</span>
            Wiring Guide &amp; Firmware
          </button>
        </div>
      </div>

    </div>
  `;
}

// Global window actions for Settings page
window.handleModeChange = function(mode) {
  import('../services/sensorService.js').then(({ sensorService }) => {
    sensorService.setMode(mode);
    if (mode === 'live') {
      showToast('Switched to Live ESP32 Mode', `Now polling http://${sensorService.config.esp32Host}/data. Real readings only!`, 'success');
    } else {
      showToast('Switched to Demo Emulation Mode', 'Sensor simulation loop with micro-drift active.', 'info');
    }
  });
};

window.saveSettings = function() {
  const host = document.getElementById('esp32HostInput')?.value?.trim() || '10.173.146.135';
  const endpoint = document.getElementById('esp32EndpointInput')?.value?.trim() || '/data';
  const port = parseInt(document.getElementById('esp32PortInput')?.value || '80', 10);
  const interval = parseInt(document.getElementById('telemetryIntervalSelect')?.value || '1000', 10);
  const transport = document.getElementById('transportSelect')?.value || 'auto';
  const tempOffset = parseFloat(document.getElementById('calTempOffset')?.value || '0.0');
  const humOffset = parseFloat(document.getElementById('calHumidityOffset')?.value || '0.0');
  const tankDepth = parseFloat(document.getElementById('calTankDepth')?.value || '120');

  const opModeRadio = document.querySelector('input[name="opMode"]:checked');
  const mode = opModeRadio ? opModeRadio.value : 'live';

  import('../data/config.js').then(({ appConfig }) => {
    appConfig.update({
      esp32Host: host,
      esp32DataEndpoint: endpoint,
      esp32Port: port,
      pollingIntervalMs: interval,
      transport: transport,
      tempOffset: isNaN(tempOffset) ? 0.0 : tempOffset,
      humidityOffset: isNaN(humOffset) ? 0.0 : humOffset,
      waterTankHeightCm: isNaN(tankDepth) ? 120.0 : tankDepth,
      mode: mode
    });

    import('../services/sensorService.js').then(({ sensorService }) => {
      sensorService.config = appConfig.get();
      sensorService.setHost(host);
      sensorService.setPollingRate(interval);
      sensorService.setMode(mode);
      showToast('Settings Saved Successfully', `ESP32 Host: ${host} | Cadence: ${interval/1000}s | Mode: ${mode.toUpperCase()}`, 'success');
    });
  });
};

window.restoreDefaultConfig = function() {
  import('../data/config.js').then(({ appConfig }) => {
    appConfig.reset();
    showToast('Default Settings Restored', 'ESP32 host reset to 10.173.146.135 and 1.0s cadence.', 'info');
    const hostEl = document.getElementById('esp32HostInput');
    if (hostEl) hostEl.value = '10.173.146.135';
    const intervalEl = document.getElementById('telemetryIntervalSelect');
    if (intervalEl) intervalEl.value = '1000';
  });
};

window.resetCalibrationOffsets = function() {
  const elTemp = document.getElementById('calTempOffset');
  const elHum = document.getElementById('calHumidityOffset');
  if (elTemp) elTemp.value = '0.0';
  if (elHum) elHum.value = '0.0';
  showToast('Calibration Offsets Reset', 'Trim values reset to factory 0.0.', 'info');
};

window.testGatewayEndpoint = function() {
  const btn = document.getElementById('pingEsp32Btn');
  const host = document.getElementById('esp32HostInput')?.value?.trim() || '10.173.146.135';
  const targetUrl = `http://${host}/data`;

  if (btn) {
    btn.innerHTML = '<span class="material-symbols-outlined text-[18px] animate-spin">sync</span> Pinging ESP32...';
    btn.classList.add('opacity-75', 'pointer-events-none');
  }

  showToast('Pinging ESP32...', `Querying ${targetUrl} via telemetry proxy`, 'info');

  fetch(`/api/esp32/ping?target=${encodeURIComponent(targetUrl)}`)
    .then(r => r.json())
    .then(res => {
      if (res.ok) {
        showToast('ESP32 Ping Succeeded!', `HTTP ${res.status} OK in ${res.latencyMs}ms from ${host}.`, 'success');
        const latDisplay = document.getElementById('probeLatencyDisplay');
        if (latDisplay) latDisplay.innerText = `${res.latencyMs} ms`;
      } else {
        showToast('ESP32 Ping Failed', `Error: ${res.error || 'Connection timed out'}`, 'error');
      }
    })
    .catch(err => {
      showToast('Ping Error', `Could not reach proxy: ${err.message}`, 'error');
    })
    .finally(() => {
      if (btn) {
        btn.innerHTML = '<span class="material-symbols-outlined text-[18px]">network_ping</span> Ping ESP32 Device Now';
        btn.classList.remove('opacity-75', 'pointer-events-none');
      }
    });
};

window.downloadConfigHeader = function() {
  const host = document.getElementById('esp32HostInput')?.value?.trim() || '10.173.146.135';
  const interval = document.getElementById('telemetryIntervalSelect')?.value || '1000';

  const configContent = `// ========================================================
// AvianPulse IoT - Auto-generated config.h
// Project: Smart Poultry Farm Monitoring with AI Disease Alerts
// B.Tech Engineering Clinics Prototype
// Node Host: ${host}
// ========================================================
#pragma once

#define ESP32_HOST_IP       "${host}"
#define TELEMETRY_ENDPOINT  "/data"
#define TELEMETRY_INTERVAL  ${interval} // milliseconds

// GPIO Pin Allocations (ESP32 DevKit V1)
#define DHTPIN              4     // DHT22 Data Pin
#define DHTTYPE             DHT22
#define TRIG_PIN            5     // HC-SR04 Trigger (Output)
#define ECHO_PIN            18    // HC-SR04 Echo (Input via 5V->3.3V Divider)
#define BUZZER_PIN          19    // Piezo Buzzer Alert Pin
#define LED_NOMINAL_PIN     21    // Green LED
#define LED_ALERT_PIN       22    // Red LED
`;

  const blob = new Blob([configContent], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'config.h';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  showToast('config.h downloaded successfully for Arduino IDE!', 'success');
};
