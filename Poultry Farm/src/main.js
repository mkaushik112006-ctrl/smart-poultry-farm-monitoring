// AvianPulse IoT - Single Page Application Router & State Orchestrator
// B.Tech Engineering Clinics Prototype
// Smart Poultry Farm Monitoring with AI Disease Alerts

import { renderSidebar } from './components/Sidebar.js';
import { renderHeader } from './components/Header.js';
import { showToast } from './components/Toast.js';
import { openEsp32WiringGuide, closeAppModal } from './components/Modal.js';
import { sensorService } from './services/sensorService.js';
import { alertService } from './services/alertService.js';
import { aiService } from './services/aiService.js';

// Import All Page Views
import { renderDashboard } from './pages/Dashboard.js';
import { renderMonitoring } from './pages/Monitoring.js';
import { renderAlerts } from './pages/Alerts.js';
import { renderAssistant } from './pages/Assistant.js';
import { renderFarmManagement } from './pages/FarmManagement.js';
import { renderDevices } from './pages/Devices.js';
import { renderArchitecture } from './pages/Architecture.js';
import { renderSettingsPage } from './pages/Settings.js';

// Expose services and tools on window for debugging & UI event handlers
window.sensorService = sensorService;
window.alertService = alertService;
window.aiService = aiService;
window.showToast = showToast;
window.openWiringModal = openEsp32WiringGuide;
window.closeAppModal = closeAppModal;

class App {
  constructor() {
    this.appEl = document.getElementById('app');
    this.currentRoute = this.getRouteFromHash();
    // Default to unpinned so sidebar floats and hides when not in use
    const savedPin = typeof localStorage !== 'undefined' ? localStorage.getItem('avianpulse_sidebar_pinned') : null;
    this.isSidebarPinned = savedPin === 'true';
    this.isSidebarOpen = this.isSidebarPinned;
    window.isSidebarPinned = this.isSidebarPinned;
    
    this.init();
  }

  getRouteFromHash() {
    const hash = window.location.hash.replace('#', '').trim();
    const validRoutes = [
      'overview',
      'live-monitoring',
      'ai-risk-and-alerts',
      'poultry-ai-assistant',
      'ai-assistant',
      'farm-management',
      'devices-and-sensors',
      'system-architecture',
      'settings'
    ];
    return validRoutes.includes(hash) ? hash : 'overview';
  }

  getCurrentState() {
    return {
      sensor: sensorService.getLatestTelemetry(),
      hardwareState: sensorService.getHardwareState(),
      packetBuffer: sensorService.getPacketBuffer(),
      telemetryHistory: sensorService.getTelemetryHistory(),
      uartLogs: sensorService.getUartLogs(),
      isPaused: sensorService.isPaused,
      activeFaultState: sensorService.activeFaultState,
      pollingRateMs: sensorService.pollingRateMs,
      pendingAlerts: alertService.getPendingCount()
    };
  }

  init() {
    // 1. Initial render of shell layout
    this.renderAppShell();

    // 2. Render initial route content
    this.renderActivePage();

    // 3. Listen to URL hash changes
    window.addEventListener('hashchange', () => {
      this.currentRoute = this.getRouteFromHash();
      this.updateSidebarActiveState();
      this.renderActivePage();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!this.isSidebarPinned) {
        this.closeFloatingSidebar();
      }
    });

    // 4. Subscribe to sensor service events for live updates
    sensorService.subscribe((telemetry) => {
      this.handleTelemetryUpdate(telemetry);
    });

    // 5. Subscribe to alert service events to update badges
    alertService.subscribe((alerts) => {
      this.handleAlertsUpdate(alerts);
    });

    // 6. Real-time header clock timer (every 1 second)
    this.startClockTimer();

    // 7. Bind global navigation helper
    window.appNavigate = (route) => {
      window.location.hash = '#' + route;
    };

    // 8. Bind floating sidebar toggles
    window.toggleFloatingSidebar = () => {
      this.toggleFloatingSidebar();
    };
    window.closeFloatingSidebar = () => {
      this.closeFloatingSidebar();
    };
    window.togglePinSidebar = () => {
      this.togglePinSidebar();
    };

    // 9. ESC key listener to quickly dismiss floating sidebar when not in use
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isSidebarOpen && !this.isSidebarPinned) {
        this.closeFloatingSidebar();
      }
    });

    // 10. Bind sync button
    window.syncTelemetryNow = () => {
      this.triggerSync();
    };

    // 11. Bind Operational Mode Switcher (Live vs Demo)
    window.toggleOperationalMode = () => {
      const currentMode = sensorService.data.mode;
      const newMode = currentMode === 'live' ? 'demo' : 'live';
      sensorService.setMode(newMode);
      showToast(
        newMode === 'live' ? 'Switched to Live ESP32 Mode' : 'Switched to Demo Simulation',
        newMode === 'live'
          ? `Ingesting live hardware telemetry from http://${sensorService.config.esp32Host}/data. Real readings only!`
          : 'Demo mathematical drift simulation loop active.',
        newMode === 'live' ? 'success' : 'info'
      );
      this.renderActivePage();
      this.updateSidebarActiveState();
    };

    // 12. Bind Simulated Spike Trigger (Guarded against Live Mode)
    window.triggerSimulateSpike = () => {
      if (sensorService.data.mode === 'live') {
        showToast('Simulation Guard', 'Cannot inject artificial spike in Live ESP32 mode. Switch to Demo mode in Settings or Overview first.', 'warning');
        return;
      }
      sensorService.injectSpike(2.1, 5.4);
      showToast('Simulated Microclimate Spike', 'Injected +2.1°C temperature and +5.4% RH spike to test alert heuristics.', 'error');
    };

    // 13. Bind CSV Export
    window.exportTelemetryCSV = () => {
      const packets = sensorService.getPacketBuffer();
      if (!packets || !packets.length) {
        showToast('Export CSV', 'No telemetry packets in buffer yet.', 'warning');
        return;
      }
      const headers = 'Packet ID,Timestamp,Temperature (°C),Humidity (% RH),Echo Distance (cm),CRC-8,Status\n';
      const rows = packets.map(p => `${p.id},${p.time},${p.temp},${p.humidity},${p.echoCm},${p.crc || '0x4F12'},${p.status || 'NORMAL'}`).join('\n');
      const blob = new Blob([headers + rows], { type: 'text/csv' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `avianpulse_telemetry_${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast('CSV Exported', 'Telemetry log downloaded successfully.', 'success');
    };

    // 14. Bind Print Clinic Report
    window.printClinicReport = () => {
      window.print();
    };
  }

  renderAppShell() {
    const state = this.getCurrentState();

    this.appEl.innerHTML = `
      <!-- Click-Away Backdrop Overlay (active when floating sidebar is open and NOT pinned) -->
      <div id="sidebar-backdrop" 
           class="fixed inset-0 bg-black/25 backdrop-blur-[2px] z-40 transition-opacity duration-300 ${
             this.isSidebarOpen && !this.isSidebarPinned ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
           }"
           onclick="window.closeFloatingSidebar()"></div>

      <!-- Floating Cyber HUD Left Navigation Sidebar -->
      <div id="sidebar-container">
        ${renderSidebar(this.currentRoute, state.pendingAlerts, state.hardwareState, this.isSidebarPinned, this.isSidebarOpen)}
      </div>

      <!-- Floating Edge HUD Trigger Tab (Quick access pill on the left screen edge) -->
      <button id="floating-hud-trigger"
              onclick="window.toggleFloatingSidebar()"
              class="fixed left-3 top-20 z-20 flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#fffffe]/90 backdrop-blur-md border-2 border-[#33272a] shadow-[3px_3px_0px_#33272a] text-[#33272a] hover:bg-[#ff8ba7] transition-all hover:translate-x-1 cursor-pointer font-ds-quilter text-xs font-bold ${
                this.isSidebarOpen ? 'hidden' : 'flex'
              }"
              title="Open Navigation HUD (Click to open, auto-hides when not in use)">
        <span class="material-symbols-outlined text-[17px] text-[#5c2438]">dock_to_left</span>
        <span class="text-[11px] font-bold">HUD</span>
        <span class="w-1.5 h-1.5 rounded-full bg-[#c3f0ca] border border-[#33272a] animate-pulse"></span>
      </button>

      <!-- Right Content Area: Full-width by default, smoothly shifts if pinned on desktop -->
      <div id="app-content-wrapper" class="flex-1 ${
        this.isSidebarPinned ? 'md:pl-[344px]' : 'pl-0'
      } flex flex-col min-h-screen bg-transparent w-full transition-all duration-300">
        
        <!-- Header Spacer & Header Bar -->
        <div id="header-container">
          ${renderHeader(state.hardwareState, state.pendingAlerts, this.isSidebarPinned)}
        </div>
        <div class="h-16 w-full flex-shrink-0"></div>

        <!-- Main Page Container: Spacious, Natural Flow, Generous Bottom Margin -->
        <main id="main-content" class="flex-1 w-full px-4 sm:px-6 lg:px-8 py-6 pb-40 max-w-[1720px] mx-auto">
          <!-- Rendered Page Content Injected Here -->
        </main>

        <!-- Minimal Footer with clinics and disclaimer attribution -->
        <footer class="py-6 px-6 lg:px-8 border-t-2 border-[#33272a] text-center text-[#594a4e] font-mono text-[12px] flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#fffffe]">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-[#ff8ba7] border border-[#33272a]"></span>
            <span class="font-bold text-[#33272a]">AvianPulse IoT Prototype • B.Tech Engineering Clinics 2024-25</span>
          </div>
          <div class="flex items-center gap-4 text-[11px] flex-wrap">
            <span>ESP32 Hardware Simulation Engine</span>
            <span>•</span>
            <span class="text-[#5c2438] font-bold">Non-Diagnostic Research Heuristics</span>
            <span>•</span>
            <button onclick="window.openWiringModal()" class="text-[#33272a] hover:text-[#ff8ba7] underline font-bold cursor-pointer">Wiring Spec</button>
          </div>
        </footer>

      </div>
    `;
  }

  renderActivePage() {
    const mainContent = document.getElementById('main-content');
    if (!mainContent) return;

    const state = this.getCurrentState();

    switch (this.currentRoute) {
      case 'overview':
        mainContent.innerHTML = renderDashboard(state);
        break;
      case 'live-monitoring':
        mainContent.innerHTML = renderMonitoring(state);
        break;
      case 'ai-risk-and-alerts':
        mainContent.innerHTML = renderAlerts(state);
        break;
      case 'poultry-ai-assistant':
      case 'ai-assistant':
        mainContent.innerHTML = renderAssistant(state);
        window.scrollChatToBottom();
        break;
      case 'farm-management':
        mainContent.innerHTML = renderFarmManagement(state);
        break;
      case 'devices-and-sensors':
        mainContent.innerHTML = renderDevices(state);
        break;
      case 'system-architecture':
        mainContent.innerHTML = renderArchitecture(state);
        break;
      case 'settings':
        mainContent.innerHTML = renderSettingsPage(state.sensor, state.hardwareState);
        break;
      default:
        mainContent.innerHTML = renderDashboard(state);
        break;
    }
  }

  updateSidebarActiveState() {
    const sidebarContainer = document.getElementById('sidebar-container');
    if (sidebarContainer) {
      const state = this.getCurrentState();
      sidebarContainer.innerHTML = renderSidebar(this.currentRoute, state.pendingAlerts, state.hardwareState, this.isSidebarPinned, this.isSidebarOpen);
    }
  }

  handleTelemetryUpdate(rawState) {
    const telemetry = (rawState && rawState.sensor) ? rawState.sensor : rawState;
    if (!telemetry) return;

    const isLive = telemetry.mode === 'live';
    const connState = telemetry.connectionState || (isLive ? (telemetry.deviceConnected ? 'live' : 'connecting') : 'demo');
    const ip = telemetry.ipAddress || '10.173.146.135';

    // Distance and Proximity Evaluation
    const distVal = (telemetry.distance !== null && typeof telemetry.distance === 'number') 
      ? telemetry.distance 
      : (telemetry.waterDistanceCm !== null && typeof telemetry.waterDistanceCm === 'number' ? telemetry.waterDistanceCm : null);
    const isDistError = distVal === null || telemetry.distanceSensorOK === false;
    const distDisplay = distVal !== null ? `${distVal.toFixed(1)}` : '--';
    const distStatus = telemetry.distanceStatus || (isDistError ? 'SENSOR ERROR' : (distVal < 7 ? 'CRITICAL' : (distVal <= 15 ? 'WARNING' : 'SAFE')));
    const distMessage = telemetry.distanceAlertMessage || (isDistError ? 'Distance Sensor Error' : (distVal < 7 ? 'Object Too Close!' : (distVal <= 15 ? 'Object Detected - Warning Zone' : 'Safe Distance')));
    const distIndicator = telemetry.distanceIndicator || (isDistError ? 'yellow' : (distVal < 7 ? 'red' : (distVal <= 15 ? 'yellow' : 'blue')));
    const scalePct = distVal !== null ? Math.min(100, Math.max(3, (distVal / 30) * 100)).toFixed(1) : 0;
    const isNoEcho = isDistError;

    // 0. Global Header Status Pill
    const headerPill = document.getElementById('headerStatusPill');
    const headerText = document.getElementById('headerStatusText');
    if (headerText) {
      headerText.innerText = connState === 'live' ? `LIVE ESP32 // ${ip}` :
        connState === 'connecting' ? `CONNECTING TO ESP32 (${ip})...` :
        connState === 'sensor-error' ? 'SENSOR ERROR // LIVE LINK' :
        connState === 'stale' ? 'STALE DATA // WAITING' :
        connState === 'disconnected' ? 'ESP32 DISCONNECTED' :
        'SIMULATED TELEMETRY LOOP // DEMO MODE';
    }
    if (headerPill) {
      headerPill.className = `hidden xl:flex items-center gap-2 px-3 py-1 rounded-lg ${
        connState === 'live' ? 'bg-[#c3f0ca] text-[#1d3d23]' :
        connState === 'connecting' ? 'bg-[#ffc6c7] text-[#33272a]' :
        connState === 'sensor-error' ? 'bg-[#ffd5d8] text-[#5c2438]' :
        connState === 'stale' ? 'bg-[#ffc6c7] text-[#33272a]' :
        connState === 'disconnected' ? 'bg-[#ff8ba7] text-[#33272a]' :
        'bg-[#ffc6c7] text-[#33272a]'
      } border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a]`;
    }

    // 1. Partial updates for Dashboard if on 'overview'
    if (this.currentRoute === 'overview') {
      const tempEl = document.getElementById('tempValueDisplay');
      const humidEl = document.getElementById('humidValueDisplay');
      const waterEl = document.getElementById('waterValueDisplay');
      const waterDistEl = document.getElementById('waterDistDisplay');
      const waterLitersEl = document.getElementById('waterLitersDisplay');
      const envStatusEl = document.getElementById('envStatusDisplay');
      const envPillEl = document.getElementById('envStatusPill');
      const thiEl = document.getElementById('thiValueDisplay');
      const topPill = document.getElementById('topStatusPill');

      const tempBadge = document.getElementById('tempBadge');
      const humidBadge = document.getElementById('humidBadge');
      const waterBadge = document.getElementById('waterBadge');
      const envBadge = document.getElementById('envBadge');
      const tempGaugeBar = document.getElementById('tempGaugeBar');
      const humidGaugeBar = document.getElementById('humidGaugeBar');
      const waterGaugeBar = document.getElementById('waterGaugeBar');
      const tempTrendEl = document.getElementById('tempTrendDisplay');
      const humidTrendEl = document.getElementById('humidTrendDisplay');
      const tempSubstatus = document.getElementById('tempSubstatus');
      const humidSubstatus = document.getElementById('humidSubstatus');
      const waterSubstatus = document.getElementById('waterSubstatus');
      const liveLinkPill = document.getElementById('liveLinkPill');
      const latencySubtext = document.getElementById('latencySubtext');
      const card4SysBadge = document.getElementById('card4SysBadge');
      const ecoScoreDisplay = document.getElementById('ecoScoreDisplay');
      const vulnScoreDisplay = document.getElementById('vulnScoreDisplay');
      const vulnStressText = document.getElementById('vulnStressText');
      const chartLiveTempCircle = document.getElementById('chartLiveTempCircle');
      const chartLiveHumidCircle = document.getElementById('chartLiveHumidCircle');
      const chartStreamBadge = document.getElementById('chartStreamBadge');
      const tableStreamBadge = document.getElementById('tableStreamBadge');
      const streamRowsEl = document.getElementById('telemetryStreamRows');

      const overviewDistVal = document.getElementById('overviewDistanceVal');
      const overviewDistUnit = document.getElementById('overviewDistanceUnit');
      const overviewDistStatusBadge = document.getElementById('overviewDistStatusBadge');
      const overviewBuzzerBadge = document.getElementById('overviewBuzzerBadge');
      const overviewDistanceDot = document.getElementById('overviewDistanceDot');

      if (tempEl && typeof telemetry.temperature === 'number') tempEl.innerText = telemetry.temperature.toFixed(1);
      if (humidEl && typeof telemetry.humidity === 'number') humidEl.innerText = telemetry.humidity.toFixed(1);
      
      // Update Ultrasonic distance & buzzer overview
      if (overviewDistVal) overviewDistVal.innerText = distDisplay;
      if (overviewDistUnit) overviewDistUnit.innerText = isDistError ? '' : 'cm';
      if (waterDistEl) waterDistEl.innerText = isDistError ? 'Sensor Error' : `${distDisplay} cm`;
      if (waterEl) waterEl.innerText = isDistError ? '--' : `${scalePct}%`;
      if (waterLitersEl) waterLitersEl.innerText = isDistError ? 'No Echo' : `${telemetry.waterLiters || 0}L`;

      if (overviewDistStatusBadge) {
        overviewDistStatusBadge.innerText = distStatus;
        overviewDistStatusBadge.className = `px-1.5 py-0.2 rounded font-bold ${
          distIndicator === 'red' ? 'bg-[#d93845] text-[#fffffe]' : (distIndicator === 'yellow' ? 'bg-[#e0a800] text-[#33272a]' : 'bg-[#2563eb] text-[#fffffe]')
        }`;
      }
      if (overviewBuzzerBadge) {
        overviewBuzzerBadge.innerText = telemetry.buzzerON ? 'BUZZER ON' : 'BUZZER OFF';
        overviewBuzzerBadge.className = `font-bold ${telemetry.buzzerON ? 'text-[#d93845] animate-pulse' : 'text-[#1d3d23]'}`;
      }
      if (overviewDistanceDot) {
        overviewDistanceDot.className = `w-2 h-2 rounded-full ${
          distIndicator === 'red' ? 'bg-[#d93845] animate-pulse' : (distIndicator === 'yellow' ? 'bg-[#e0a800]' : 'bg-[#2563eb]')
        } border border-[#33272a]`;
      }

      if (envStatusEl) {
        envStatusEl.innerText = telemetry.status || 'NORMAL';
        envStatusEl.className = `font-mono text-[30px] font-bold ${
          telemetry.status && telemetry.status.includes('CRITICAL') ? 'text-[#d93845]' :
          telemetry.status && telemetry.status.includes('WARN') ? 'text-[#d97706]' : 'text-[#1d3d23]'
        }`;
      }
      if (envPillEl) envPillEl.innerText = telemetry.status || 'NORMAL';
      if (thiEl && typeof telemetry.thiIndex !== 'undefined') thiEl.innerText = telemetry.thiIndex;

      // Gauges & Trends
      if (tempGaugeBar && typeof telemetry.temperature === 'number') {
        const pct = Math.min(100, Math.max(0, ((telemetry.temperature - 20) / 16) * 100)).toFixed(1);
        tempGaugeBar.style.width = `${pct}%`;
      }
      if (humidGaugeBar && typeof telemetry.humidity === 'number') {
        const pct = Math.min(100, Math.max(0, ((telemetry.humidity - 30) / 60) * 100)).toFixed(1);
        humidGaugeBar.style.width = `${pct}%`;
      }
      if (waterGaugeBar) {
        waterGaugeBar.style.width = `${scalePct}%`;
        waterGaugeBar.className = `h-full transition-all duration-500 rounded-full ${
          distIndicator === 'red' ? 'bg-[#d93845]' : (distIndicator === 'yellow' ? 'bg-[#e0a800]' : 'bg-[#2563eb]')
        }`;
      }

      if (tempTrendEl && telemetry.tempTrend) tempTrendEl.innerText = telemetry.tempTrend;
      if (humidTrendEl && telemetry.humidityTrend) humidTrendEl.innerText = telemetry.humidityTrend;

      if (tempSubstatus) {
        tempSubstatus.innerText = telemetry.temperature === null ? 'Sensor Disconnected' : (telemetry.temperature > 32 ? 'Thermal Warning' : 'Nominal Comfort');
      }
      if (humidSubstatus) {
        humidSubstatus.innerText = telemetry.humidity === null ? 'Sensor Disconnected' : (telemetry.humidity > 70 ? 'Damp Litter Precursor' : 'Optimal Moisture');
      }
      if (waterSubstatus) {
        waterSubstatus.innerText = distMessage;
      }

      if (tempBadge) tempBadge.innerText = isLive ? 'LIVE ESP32' : 'DEMO DATA';
      if (humidBadge) humidBadge.innerText = isLive ? 'LIVE ESP32' : 'DEMO DATA';
      if (waterBadge) waterBadge.innerText = isLive ? 'LIVE ESP32' : 'DEMO DATA';
      if (envBadge) envBadge.innerText = isLive ? 'LIVE' : 'DEMO';

      if (liveLinkPill) {
        liveLinkPill.innerText = connState === 'live' ? `LINK: OK (${telemetry.latencyMs || 25}ms)` : (connState === 'sensor-error' ? 'LINK: SENSOR ERR' : 'LINK: OFF');
      }
      if (latencySubtext) {
        latencySubtext.innerText = isLive ? `${telemetry.latencyMs || 25}ms Latency` : '115200 Baud UART';
      }
      if (card4SysBadge) {
        card4SysBadge.innerText = connState === 'live' ? 'LIVE_OK' : (connState === 'sensor-error' ? 'SYS_WARN' : 'SYS_OK');
      }

      if (ecoScoreDisplay) ecoScoreDisplay.innerText = telemetry.ecoScore || 88;
      const currentVuln = telemetry.vulnScore !== undefined ? telemetry.vulnScore : Math.max(0, 100 - (telemetry.ecoScore || 85));
      if (vulnScoreDisplay) vulnScoreDisplay.innerText = currentVuln;
      if (vulnStressText) {
        vulnStressText.innerText = currentVuln > 50 ? 'Elevated Environmental Stress' : 'Low Environmental Stress';
        vulnStressText.className = `font-aurine text-[18px] font-bold ${currentVuln > 50 ? 'text-[#d93845]' : 'text-[#33272a]'} mt-0.5`;
      }

      // Chart Live Point Dynamic Animation
      if (chartLiveTempCircle && typeof telemetry.temperature === 'number') {
        const clampedT = Math.min(36, Math.max(18, telemetry.temperature));
        const chartYTemp = 240 - ((clampedT - 18) / 18) * 210;
        chartLiveTempCircle.setAttribute('cy', chartYTemp.toFixed(1));
      }
      if (chartLiveHumidCircle && typeof telemetry.humidity === 'number') {
        const clampedH = Math.min(85, Math.max(40, telemetry.humidity));
        const chartYHum = 240 - ((clampedH - 40) / 45) * 210;
        chartLiveHumidCircle.setAttribute('cy', chartYHum.toFixed(1));
      }
      if (chartStreamBadge) {
        chartStreamBadge.innerText = isLive ? 'LIVE ESP32' : 'DEMO STREAM';
        chartStreamBadge.className = `px-2 py-0.2 rounded ${isLive ? 'cyber-badge-mint' : 'cyber-badge-pink'} text-[9px]`;
      }
      if (tableStreamBadge) {
        tableStreamBadge.innerText = isLive ? 'LIVE ESP32 STREAM' : 'DEMO STREAM';
        tableStreamBadge.className = `px-2 py-0.2 rounded ${isLive ? 'cyber-badge-mint' : 'cyber-badge-pink'} text-[9px]`;
      }

      // Live Telemetry Buffer Table Update
      const packets = rawState.packetBuffer || sensorService.getPacketBuffer();
      if (streamRowsEl && packets && packets.length) {
        streamRowsEl.innerHTML = packets.slice(0, 8).map((pkt, idx) => `
          <tr class="hover:bg-[#f2dfd5] transition-colors ${idx === 0 ? 'bg-[#c3f0ca]/25 font-bold' : ''}">
            <td class="py-2 px-3 font-bold ${String(pkt.status).includes('SPIKE') ? 'text-[#d93845]' : 'text-[#33272a]'}">${pkt.id}</td>
            <td class="py-2 px-3 text-[#594a4e]">${pkt.time}</td>
            <td class="py-2 px-3 font-bold ${String(pkt.status).includes('SPIKE') ? 'text-[#d93845]' : 'text-[#33272a]'}">${pkt.temp}</td>
            <td class="py-2 px-3 text-[#33272a]">${pkt.humidity}</td>
            <td class="py-2 px-3 text-[#33272a]">${pkt.echoCm}</td>
            <td class="py-2 px-3">
              <span class="inline-flex items-center gap-1 px-1.5 py-0.2 rounded ${String(pkt.status).includes('SPIKE') ? 'cyber-badge-pink text-[#d93845]' : 'bg-[#c3f0ca] border border-[#33272a] text-[#1d3d23]'} text-[10px] font-bold">
                ● ${pkt.crc} (${pkt.status})
              </span>
            </td>
          </tr>
        `).join('');
      }

      if (topPill) {
        topPill.querySelector('span:last-child').innerText = 
          connState === 'live' ? `LIVE ESP32 // ${ip}` :
          connState === 'connecting' ? 'CONNECTING TO ESP32...' :
          connState === 'sensor-error' ? 'SENSOR ERROR // LIVE LINK' :
          connState === 'stale' ? 'STALE DATA // WAITING' :
          connState === 'disconnected' ? 'ESP32 DISCONNECTED' :
          'SYS_LOOP // DEMO SIMULATED';
      }
    }

    // 2. Partial updates for Live Monitoring if on 'live-monitoring'
    if (this.currentRoute === 'live-monitoring') {
      // Temperature DHT22
      const liveTempBig = document.getElementById('liveTempBig');
      const liveTempBar = document.getElementById('liveTempBar');
      const liveChartTempNowText = document.getElementById('liveChartTempNowText');
      if (liveTempBig) liveTempBig.innerText = (telemetry.temperature !== null && typeof telemetry.temperature === 'number') ? telemetry.temperature.toFixed(1) : '--';
      if (liveTempBar && typeof telemetry.temperature === 'number') {
        const pct = Math.min(100, Math.max(0, ((telemetry.temperature - 20) / 16) * 100));
        liveTempBar.style.width = `${pct}%`;
      }
      if (liveChartTempNowText) {
        liveChartTempNowText.innerText = `Current: ${(telemetry.temperature !== null && typeof telemetry.temperature === 'number') ? telemetry.temperature.toFixed(1) : '--'}°C`;
      }

      // Humidity DHT22
      const liveHumidBig = document.getElementById('liveHumidBig');
      const liveHumidBar = document.getElementById('liveHumidBar');
      const liveChartHumNowText = document.getElementById('liveChartHumNowText');
      if (liveHumidBig) liveHumidBig.innerText = (telemetry.humidity !== null && typeof telemetry.humidity === 'number') ? telemetry.humidity.toFixed(1) : '--';
      if (liveHumidBar && typeof telemetry.humidity === 'number') {
        const pct = Math.min(100, Math.max(0, ((telemetry.humidity - 30) / 60) * 100));
        liveHumidBar.style.width = `${pct}%`;
      }
      if (liveChartHumNowText) {
        liveChartHumNowText.innerText = `Current: ${(telemetry.humidity !== null && typeof telemetry.humidity === 'number') ? telemetry.humidity.toFixed(1) : '--'}%`;
      }

      // HC-SR04 Ultrasonic Distance Sensor Card Elements
      const liveDistanceBig = document.getElementById('liveDistanceBig');
      const liveDistanceUnit = document.getElementById('liveDistanceUnit');
      const liveDistanceStatusBadge = document.getElementById('liveDistanceStatusBadge');
      const liveDistanceMessage = document.getElementById('liveDistanceMessage');
      const liveBuzzerStatusBadge = document.getElementById('liveBuzzerStatusBadge');
      const liveLedRed = document.getElementById('liveLedRed');
      const liveLedYellow = document.getElementById('liveLedYellow');
      const liveLedBlue = document.getElementById('liveLedBlue');
      const liveDistanceScaleBar = document.getElementById('liveDistanceScaleBar');
      const liveDistanceDetectedText = document.getElementById('liveDistanceDetectedText');
      const liveDistanceUpdatedTime = document.getElementById('liveDistanceUpdatedTime');
      const liveLastSyncTime = document.getElementById('liveLastSyncTime');
      const liveChartDistNowText = document.getElementById('liveChartDistNowText');

      if (liveDistanceBig) liveDistanceBig.innerText = distDisplay;
      if (liveDistanceUnit) liveDistanceUnit.innerText = isDistError ? '' : 'cm';
      
      if (liveDistanceStatusBadge) {
        liveDistanceStatusBadge.innerText = distStatus;
        liveDistanceStatusBadge.className = `px-2 py-0.5 rounded text-[10px] font-mono font-bold tracking-wider ${
          distIndicator === 'red' ? 'bg-[#d93845] text-[#fffffe] border border-[#33272a]' :
          distIndicator === 'yellow' ? 'bg-[#e0a800] text-[#33272a] border border-[#33272a]' :
          'bg-[#2563eb] text-[#fffffe] border border-[#33272a]'
        }`;
      }

      if (liveDistanceMessage) {
        liveDistanceMessage.innerHTML = `
          <span class="w-2.5 h-2.5 rounded-full ${
            distIndicator === 'red' ? 'bg-[#d93845] animate-ping' :
            distIndicator === 'yellow' ? 'bg-[#e0a800]' : 'bg-[#2563eb]'
          } border border-[#33272a]" id="liveDistanceIndicatorDot"></span>
          <span>${distMessage}</span>
        `;
      }

      if (liveBuzzerStatusBadge) {
        liveBuzzerStatusBadge.innerText = telemetry.buzzerON ? 'BUZZER: ON' : 'BUZZER: OFF';
        liveBuzzerStatusBadge.className = `px-2.5 py-1 rounded-lg border-2 border-[#33272a] font-mono text-[11px] font-bold ${
          telemetry.buzzerON ? 'bg-[#d93845] text-[#fffffe] animate-pulse shadow-[2px_2px_0px_#33272a]' : 'bg-[#faeee7] text-[#594a4e]'
        }`;
      }

      if (liveLedRed) {
        liveLedRed.className = `w-2.5 h-2.5 rounded-full border border-[#33272a] ${distIndicator === 'red' ? 'bg-[#d93845] shadow-[0_0_6px_#d93845]' : 'bg-[#33272a]/20'}`;
      }
      if (liveLedYellow) {
        liveLedYellow.className = `w-2.5 h-2.5 rounded-full border border-[#33272a] ${distIndicator === 'yellow' ? 'bg-[#e0a800] shadow-[0_0_6px_#e0a800]' : 'bg-[#33272a]/20'}`;
      }
      if (liveLedBlue) {
        liveLedBlue.className = `w-2.5 h-2.5 rounded-full border border-[#33272a] ${distIndicator === 'blue' ? 'bg-[#2563eb] shadow-[0_0_6px_#2563eb]' : 'bg-[#33272a]/20'}`;
      }

      if (liveDistanceScaleBar) {
        liveDistanceScaleBar.style.width = `${scalePct}%`;
        liveDistanceScaleBar.className = `h-full transition-all duration-500 rounded-full ${
          distIndicator === 'red' ? 'bg-[#d93845]' :
          distIndicator === 'yellow' ? 'bg-[#e0a800]' : 'bg-[#2563eb]'
        }`;
      }

      if (liveDistanceDetectedText) {
        liveDistanceDetectedText.innerText = telemetry.chickenDetected ? 'Object In Range' : 'No Object';
      }
      if (liveDistanceUpdatedTime) {
        liveDistanceUpdatedTime.innerText = telemetry.lastSuccessfulTime || 'Waiting...';
      }
      if (liveLastSyncTime) {
        liveLastSyncTime.innerText = telemetry.lastSuccessfulTime || 'Waiting for initial sync...';
      }
      if (liveChartDistNowText) {
        liveChartDistNowText.innerText = `Current: ${distDisplay} cm`;
      }

      // Connection Indicators
      const monitoringConnText = document.getElementById('monitoringConnText');
      const monitoringConnBadge = document.getElementById('monitoringConnBadge');
      const monitoringConnDot = document.getElementById('monitoringConnDot');
      const monitoringModeBadge = document.getElementById('monitoringModeBadge');
      const monitoringEnvBadge = document.getElementById('monitoringEnvBadge');
      const liveConnDiagnostics = document.getElementById('liveConnDiagnostics');

      if (monitoringConnText) {
        monitoringConnText.innerText = 
          connState === 'live' ? `ESP32 LIVE (${ip})` :
          connState === 'connecting' ? 'CONNECTING TO ESP32...' :
          connState === 'sensor-error' ? 'SENSOR ERROR // LIVE LINK' :
          connState === 'disconnected' ? 'ESP32 DISCONNECTED' :
          'DEMO STREAM ACTIVE';
      }
      if (monitoringConnBadge) {
        monitoringConnBadge.className = `inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded ${
          connState === 'live' ? 'cyber-badge-mint' :
          connState === 'connecting' ? 'cyber-badge-blush' :
          connState === 'sensor-error' ? 'bg-[#ffc6c7] text-[#5c2438] border border-[#33272a]' :
          connState === 'disconnected' ? 'cyber-badge-berry' :
          'cyber-badge-pink'
        } text-[10px] font-bold tracking-wide uppercase`;
      }
      if (monitoringConnDot) {
        monitoringConnDot.className = `w-2 h-2 rounded-full ${
          connState === 'live' ? 'bg-[#1d3d23] animate-ping' :
          connState === 'connecting' ? 'bg-[#5c2438] animate-pulse' :
          connState === 'sensor-error' ? 'bg-[#e0a800] animate-pulse' :
          connState === 'disconnected' ? 'bg-[#d93845]' :
          'bg-[#5c2438] animate-pulse'
        }`;
      }
      if (monitoringModeBadge) {
        monitoringModeBadge.innerText = isLive ? 'LIVE HARDWARE' : 'DEMO DATA';
        monitoringModeBadge.className = `px-2 py-0.2 rounded ${isLive ? 'cyber-badge-mint' : 'cyber-badge-pink'} text-[9px] uppercase font-mono font-bold`;
      }
      if (monitoringEnvBadge) {
        monitoringEnvBadge.innerText = `STATUS: ${telemetry.status || distStatus}`;
        monitoringEnvBadge.className = `px-2 py-0.2 rounded ${
          (telemetry.status || distStatus) === 'CRITICAL' ? 'cyber-badge-berry' : 
          ((telemetry.status || distStatus) === 'WARNING' || (telemetry.status || distStatus) === 'SENSOR ERROR' ? 'cyber-badge-blush' : 'cyber-badge-mint')
        } text-[9px] uppercase font-mono font-bold`;
      }
      if (liveConnDiagnostics) {
        if (telemetry.isCorsBlocked) {
          liveConnDiagnostics.classList.remove('hidden');
          liveConnDiagnostics.classList.add('flex');
        } else {
          liveConnDiagnostics.classList.add('hidden');
          liveConnDiagnostics.classList.remove('flex');
        }
      }

      // Dynamic redrawing of the 3 SVG telemetry charts
      const history = rawState.telemetryHistory || sensorService.getTelemetryHistory();
      if (history && history.length > 0) {
        this.renderSvgLiveCharts(history);
      }
    }

    // 3. Append to UART logs if on 'devices-and-sensors'
    if (this.currentRoute === 'devices-and-sensors') {
      const terminal = document.getElementById('uartTerminalStream') || document.getElementById('uartTerminalBody');
      if (terminal) {
        const logs = sensorService.getUartLogs();
        const latest = logs[logs.length - 1];
        if (latest) {
          const line = document.createElement('div');
          line.className = 'leading-relaxed text-[#c3f0ca] hover:bg-[#fffffe]/10 px-1.5 py-0.5 rounded transition-colors';
          line.innerHTML = typeof latest === 'string' ? latest : (latest.msg || JSON.stringify(latest));
          terminal.appendChild(line);
          terminal.scrollTop = terminal.scrollHeight;
        }
      }
    }
  }

  renderSvgLiveCharts(history) {
    if (!history || !history.length) return;

    // 1. Temperature Chart (min 15°C, max 40°C, y: 140 to 20, limit line at 33°C)
    const temps = history.map(h => h.temp).filter(t => t !== null && typeof t === 'number');
    if (temps.length) {
      const lineEl = document.getElementById('liveChartTempLine');
      const areaEl = document.getElementById('liveChartTempArea');
      const circleEl = document.getElementById('liveChartTempCircle');
      const res = this.generateSvgPath(temps, 15, 40, 20, 140, 150);
      if (res) {
        if (lineEl) lineEl.setAttribute('d', res.lineD);
        if (areaEl) areaEl.setAttribute('d', res.areaD);
        if (circleEl) {
          circleEl.setAttribute('cx', res.lastPt.x);
          circleEl.setAttribute('cy', res.lastPt.y);
        }
      }
    }

    // 2. Humidity Chart (min 20%, max 100%, y: 140 to 20)
    const hums = history.map(h => h.humidity).filter(h => h !== null && typeof h === 'number');
    if (hums.length) {
      const lineEl = document.getElementById('liveChartHumLine');
      const areaEl = document.getElementById('liveChartHumArea');
      const circleEl = document.getElementById('liveChartHumCircle');
      const res = this.generateSvgPath(hums, 20, 100, 20, 140, 150);
      if (res) {
        if (lineEl) lineEl.setAttribute('d', res.lineD);
        if (areaEl) areaEl.setAttribute('d', res.areaD);
        if (circleEl) {
          circleEl.setAttribute('cx', res.lastPt.x);
          circleEl.setAttribute('cy', res.lastPt.y);
        }
      }
    }

    // 3. Ultrasonic Distance Chart (min 0cm, max 35cm, y: 140 to 20, 7cm critical at 112)
    const dists = history.map(h => h.distance).filter(d => d !== null && typeof d === 'number');
    if (dists.length) {
      const lineEl = document.getElementById('liveChartDistLine');
      const areaEl = document.getElementById('liveChartDistArea');
      const circleEl = document.getElementById('liveChartDistCircle');
      const res = this.generateSvgPath(dists, 0, 35, 20, 140, 150);
      if (res) {
        if (lineEl) lineEl.setAttribute('d', res.lineD);
        if (areaEl) areaEl.setAttribute('d', res.areaD);
        if (circleEl) {
          circleEl.setAttribute('cx', res.lastPt.x);
          circleEl.setAttribute('cy', res.lastPt.y);
        }
      }
    }
  }

  generateSvgPath(values, minVal, maxVal, minY = 20, maxY = 140, bottomY = 150) {
    if (!values || !values.length) return null;
    const n = values.length;
    const coords = values.map((v, i) => {
      const x = n === 1 ? 360 : (i / (n - 1)) * 360;
      const clampedVal = Math.min(maxVal, Math.max(minVal, v));
      const norm = (clampedVal - minVal) / (maxVal - minVal);
      const y = maxY - norm * (maxY - minY);
      return { x: +x.toFixed(1), y: +y.toFixed(1) };
    });

    if (n === 1) {
      coords.unshift({ x: 0, y: coords[0].y });
    }

    const lineD = coords.map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt.x},${pt.y}`).join(' ');
    const areaD = `${lineD} L${coords[coords.length - 1].x},${bottomY} L${coords[0].x},${bottomY} Z`;
    const lastPt = coords[coords.length - 1];

    return { lineD, areaD, lastPt };
  }

  handleAlertsUpdate(alerts) {
    const pendingCount = alerts.filter(a => a.status === 'Active').length;
    // Update badge in sidebar without tearing down page DOM
    this.updateSidebarActiveState();
  }

  startClockTimer() {
    const clockEl = document.getElementById('headerClockDisplay');
    setInterval(() => {
      const now = new Date();
      // Format as YYYY-MM-DD HH:mm:ss IST
      const date = now.toISOString().slice(0, 10);
      const time = now.toTimeString().slice(0, 8);
      const el = document.getElementById('headerClockDisplay');
      if (el) {
        el.innerText = `${date} ${time} IST`;
      }
    }, 1000);
  }

  toggleFloatingSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
    this.syncSidebarDOM();
  }

  closeFloatingSidebar() {
    if (!this.isSidebarPinned) {
      this.isSidebarOpen = false;
      this.syncSidebarDOM();
    }
  }

  togglePinSidebar() {
    this.isSidebarPinned = !this.isSidebarPinned;
    window.isSidebarPinned = this.isSidebarPinned;
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('avianpulse_sidebar_pinned', String(this.isSidebarPinned));
    }
    if (this.isSidebarPinned) {
      this.isSidebarOpen = true;
    }
    this.updateSidebarActiveState();
    this.updateLayoutPinnedState();
    this.syncSidebarDOM();
    showToast(
      this.isSidebarPinned ? 'Sidebar Pinned' : 'Sidebar Floating',
      this.isSidebarPinned ? 'HUD will remain visible on desktop.' : 'HUD will now float and auto-hide when not in use.',
      'info'
    );
  }

  updateLayoutPinnedState() {
    const contentWrapper = document.getElementById('app-content-wrapper');
    const header = document.getElementById('app-header');
    if (contentWrapper) {
      if (this.isSidebarPinned) {
        contentWrapper.classList.add('md:pl-[344px]');
        contentWrapper.classList.remove('pl-0');
      } else {
        contentWrapper.classList.remove('md:pl-[344px]');
        contentWrapper.classList.add('pl-0');
      }
    }
    if (header) {
      if (this.isSidebarPinned) {
        header.classList.add('md:left-[344px]');
        header.classList.remove('left-0');
      } else {
        header.classList.remove('md:left-[344px]');
        header.classList.add('left-0');
      }
    }
  }

  syncSidebarDOM() {
    const sidebar = document.getElementById('app-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const trigger = document.getElementById('floating-hud-trigger');

    if (sidebar) {
      if (this.isSidebarOpen) {
        sidebar.classList.remove('-translate-x-[calc(100%+32px)]', 'opacity-0', 'pointer-events-none');
        sidebar.classList.add('translate-x-0', 'opacity-100', 'pointer-events-auto');
      } else {
        sidebar.classList.remove('translate-x-0', 'opacity-100', 'pointer-events-auto');
        sidebar.classList.add('-translate-x-[calc(100%+32px)]', 'opacity-0', 'pointer-events-none');
      }
    }

    if (backdrop) {
      if (this.isSidebarOpen && !this.isSidebarPinned) {
        backdrop.classList.remove('hidden', 'opacity-0', 'pointer-events-none');
        backdrop.classList.add('block', 'opacity-100', 'pointer-events-auto');
      } else {
        backdrop.classList.remove('block', 'opacity-100', 'pointer-events-auto');
        backdrop.classList.add('hidden', 'opacity-0', 'pointer-events-none');
      }
    }

    if (trigger) {
      if (this.isSidebarOpen) {
        trigger.classList.add('hidden');
        trigger.classList.remove('flex');
      } else {
        trigger.classList.remove('hidden');
        trigger.classList.add('flex');
      }
    }
  }

  triggerSync() {
    const icon = document.getElementById('headerSyncIcon');
    if (icon) {
      icon.classList.add('animate-spin');
    }
    sensorService.syncNow();
    showToast('Telemetry Synchronized', 'ESP32 mock register read completed successfully. CRC validated.', 'success');
    setTimeout(() => {
      if (icon) icon.classList.remove('animate-spin');
    }, 800);
  }
}

// Instantiate and mount the application immediately or when DOM is ready
function initApp() {
  if (!window.appInstance) {
    try {
      window.appInstance = new App();
      console.log('AvianPulse IoT Application Initialized Successfully.');
    } catch (err) {
      console.error('Fatal initialization error in AvianPulse App:', err);
      const appEl = document.getElementById('app');
      if (appEl) {
        appEl.innerHTML = `
          <div style="padding: 2rem; color: #ba1a1a; font-family: sans-serif;">
            <h2>Application Initialization Error</h2>
            <pre style="background: #fff; padding: 1rem; border: 1px solid #ddd; border-radius: 8px;">${err.stack || err.message}</pre>
          </div>
        `;
      }
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
