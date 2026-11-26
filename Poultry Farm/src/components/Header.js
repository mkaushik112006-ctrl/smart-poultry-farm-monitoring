// AvianPulse IoT - Top Header Component
// Cybercore & Paper Texture with Aurine & DS quilter Typography
// Palette: Background #faeee7 | Headline & Stroke #33272a | Paragraph #594a4e
// Highlight #ff8ba7 | Secondary #ffc6c7 | Tertiary #c3f0ca | Mulled Berry #5c2438 | Petal Beige #f2dfd5

export function renderHeader(hardwareState = {}, pendingAlerts = 2, isPinned = false) {
  const isLive = hardwareState.mode === 'live';
  const isDemo = !isLive;
  const connState = hardwareState.connectionState || (isLive ? (hardwareState.deviceConnected ? 'live' : 'connecting') : 'demo');
  const ip = hardwareState.ipAddress || '10.173.146.135';
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10);
  const timeStr = now.toTimeString().slice(0, 8);

  const leftOffsetClass = isPinned ? 'md:left-[344px]' : 'left-0';

  return `
    <header id="app-header" class="fixed top-0 ${leftOffsetClass} right-0 h-16 bg-[#faeee7]/95 backdrop-blur-md border-b-2 border-[#33272a] shadow-[0px_2px_0px_#33272a] z-30 transition-all duration-300">
      <div class="h-16 w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        <!-- Left: Floating HUD Trigger & Facility Context -->
        <div class="flex items-center gap-3">
          <!-- Cyber HUD Menu Button (Opens floating sidebar that hides when not in use) -->
          <button class="flex items-center gap-2 px-3 py-1.5 rounded-xl cyber-btn-pink text-[#33272a] font-ds-quilter font-bold text-xs cursor-pointer shadow-[2px_2px_0px_#33272a] hover:translate-x-0.5 transition-all"
                  onclick="window.toggleFloatingSidebar()"
                  title="Open Navigation HUD (Hides when not in use)">
            <span class="material-symbols-outlined text-[19px]">dock_to_left</span>
            <span class="hidden sm:inline">HUD [MENU]</span>
            <span class="w-2 h-2 rounded-full bg-[#c3f0ca] border border-[#33272a] animate-pulse"></span>
          </button>

          <div class="flex items-center gap-2 text-[#594a4e] font-ds-quilter text-[13px]">
            <div class="w-7 h-7 rounded-md bg-[#fffffe] border-1.5 border-[#33272a] flex items-center justify-center text-[#5c2438] shadow-[1px_1px_0px_#33272a]">
              <span class="material-symbols-outlined text-[17px]">warehouse</span>
            </div>
            <span class="text-[#33272a] font-bold truncate max-w-[200px] sm:max-w-md font-aurine text-[15px]">
              GreenValley Farm // Shed 04 (Flock #12)
            </span>
            <span class="material-symbols-outlined text-[18px] text-[#594a4e] cursor-pointer hover:text-[#33272a]" onclick="window.appNavigate('farm-management')" title="Manage Facility">expand_more</span>
          </div>
        </div>

        <!-- Center: Dynamic Connection State & Node Notice (Desktop) -->
        <div id="headerStatusPill" class="hidden xl:flex items-center gap-2 px-3 py-1 rounded-lg ${
          connState === 'live' ? 'bg-[#c3f0ca] text-[#1d3d23]' :
          connState === 'connecting' ? 'bg-[#ffc6c7] text-[#33272a]' :
          connState === 'stale' ? 'bg-[#ffc6c7] text-[#33272a]' :
          connState === 'disconnected' ? 'bg-[#ff8ba7] text-[#33272a]' :
          'bg-[#ffc6c7] text-[#33272a]'
        } border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a]">
          <span class="w-2 h-2 rounded-full ${
            connState === 'live' ? 'bg-[#1d3d23] animate-ping' :
            connState === 'connecting' ? 'bg-[#5c2438] animate-pulse' :
            connState === 'stale' ? 'bg-[#5c2438]' :
            connState === 'disconnected' ? 'bg-[#d93845]' :
            'bg-[#5c2438] animate-pulse'
          }"></span>
          <span class="font-mono text-[11px] font-bold tracking-wider uppercase" id="headerStatusText">
            ${
              connState === 'live' ? `LIVE ESP32 // ${ip}` :
              connState === 'connecting' ? `CONNECTING TO ESP32 (${ip})...` :
              connState === 'stale' ? 'STALE DATA // WAITING' :
              connState === 'disconnected' ? 'ESP32 DISCONNECTED' :
              'SIMULATED TELEMETRY LOOP // DEMO MODE'
            }
          </span>
        </div>

        <!-- Right: Telemetry Clock, Refresh, Alert Bell & Profile -->
        <div class="flex items-center gap-2 sm:gap-3">
          <!-- Real-time Clock in Paper Box -->
          <div class="hidden sm:flex items-center gap-1.5 font-mono text-[11px] text-[#33272a] bg-[#fffffe] px-2.5 py-1 rounded-lg border-1.5 border-[#33272a] shadow-[2px_2px_0px_#33272a]">
            <span class="material-symbols-outlined text-[14px] text-[#5c2438]">schedule</span>
            <span id="headerClockDisplay" class="font-bold">${dateStr} ${timeStr}</span>
          </div>

          <!-- Manual Refresh / Sync Button (Cyber tactile) -->
          <button class="p-1.5 rounded-lg cyber-btn-white text-[#33272a] hover:bg-[#ff8ba7]"
                  onclick="window.syncTelemetryNow()"
                  title="Sync Telemetry Stream">
            <span class="material-symbols-outlined text-[18px]" id="headerSyncIcon">sync</span>
          </button>

          <!-- Notifications Alert Bell (Cyber tactile) -->
          <button class="relative p-1.5 rounded-lg cyber-btn-white text-[#33272a] hover:bg-[#ff8ba7]"
                  onclick="window.appNavigate('ai-risk-and-alerts')"
                  title="${pendingAlerts} Pending Alerts">
            <span class="material-symbols-outlined text-[18px]">notifications</span>
            ${pendingAlerts > 0 ? `
              <span class="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#ff8ba7] border-1.5 border-[#33272a] text-[9px] font-mono font-bold flex items-center justify-center animate-bounce">
                ${pendingAlerts}
              </span>
            ` : ''}
          </button>

          <!-- User Profile Box -->
          <div class="flex items-center gap-2 pl-1 cursor-pointer" onclick="window.appNavigate('settings')">
            <div class="w-8 h-8 rounded-lg bg-[#ff8ba7] border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a] flex items-center justify-center text-[#33272a]">
              <span class="material-symbols-outlined text-[18px]">person</span>
            </div>
            <div class="hidden 2xl:flex flex-col text-left">
              <span class="font-ds-quilter text-[12px] text-[#33272a] font-bold leading-tight">Eng. Clinics Reviewer</span>
              <span class="font-mono text-[10px] text-[#5c2438]">SCHOLAR // 01</span>
            </div>
          </div>
        </div>

      </div>
    </header>
  `;
}
