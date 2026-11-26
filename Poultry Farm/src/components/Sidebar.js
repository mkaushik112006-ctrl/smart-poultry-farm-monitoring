// AvianPulse IoT - Floating Cybercore HUD Sidebar Navigation
// Cybercore & Paper Texture with Aurine (Luxury Branding) & DS quilter Typography
// Palette: Background #faeee7 | Headline & Stroke #33272a | Paragraph #594a4e
// Highlight #ff8ba7 | Secondary #ffc6c7 | Tertiary #c3f0ca | Mulled Berry #5c2438 | Petal Beige #f2dfd5

export function renderSidebar(currentPath, pendingAlertsCount = 2, hardwareState = {}, isPinned = false, isOpen = false) {
  const isDemo = hardwareState.mode !== 'live';
  
  const navItems = [
    { id: 'overview', label: 'Overview', icon: 'grid_view', code: '01' },
    { id: 'live-monitoring', label: 'Live Monitoring', icon: 'sensors', code: '02' },
    { id: 'ai-risk-and-alerts', label: 'AI Risk & Alerts', icon: 'warning', badge: pendingAlertsCount, code: '03' },
    { id: 'poultry-ai-assistant', label: 'Poultry AI Assistant', icon: 'smart_toy', code: '04' },
    { id: 'farm-management', label: 'Farm Management', icon: 'warehouse', code: '05' },
    { id: 'devices-and-sensors', label: 'Devices & Sensors', icon: 'hub', code: '06' },
    { id: 'system-architecture', label: 'System Architecture', icon: 'schema', code: '07' },
    { id: 'settings', label: 'Settings & Wiring', icon: 'settings', code: '08' }
  ];

  return `
    <aside id="app-sidebar" 
           class="fixed top-4 bottom-4 left-4 w-80 max-w-[calc(100vw-32px)] cyber-floating-hud z-50 flex flex-col justify-between transition-all duration-300 ease-out select-none ${
             isOpen ? 'translate-x-0 opacity-100 pointer-events-auto' : '-translate-x-[calc(100%+32px)] opacity-0 pointer-events-none'
           }">
      
      <!-- Top Cyber HUD Terminal Header -->
      <div class="flex flex-col flex-1 overflow-y-auto custom-scrollbar">
        
        <!-- Header with Luxury Branding & HUD Controls -->
        <div class="px-5 py-4 border-b-2 border-[#33272a] bg-[#faeee7] rounded-t-[18px]">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2.5 cursor-pointer" onclick="window.appNavigate('overview'); if(!window.isSidebarPinned) window.closeFloatingSidebar();">
              <div class="w-10 h-10 rounded-xl bg-[#ff8ba7] border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a] flex items-center justify-center text-[#33272a] shrink-0">
                <span class="material-symbols-outlined text-[24px]">cruelty_free</span>
              </div>
              <div class="flex flex-col">
                <span class="font-aurine text-[20px] text-[#33272a] tracking-tight font-bold leading-tight">AvianPulse IoT</span>
                <div class="flex items-center gap-1.5 mt-0.5">
                  <span class="text-[9px] font-mono font-bold tracking-wider text-[#5c2438] bg-[#ffc6c7] px-1.5 py-0.2 rounded border border-[#33272a]">[CYBER // v2.4]</span>
                  <span class="text-[9px] font-mono text-[#594a4e] uppercase">B.Tech Clinics</span>
                </div>
              </div>
            </div>

            <!-- Header Controls: Pin & Close -->
            <div class="flex items-center gap-1.5">
              <!-- Pin Toggle Button (Desktop) -->
              <button class="hidden md:flex p-1.5 rounded-lg border-1.5 border-[#33272a] ${
                isPinned ? 'bg-[#c3f0ca] text-[#1d3d23]' : 'bg-[#fffffe] text-[#594a4e] hover:bg-[#ffc6c7]'
              } shadow-[1px_1px_0px_#33272a] transition-all cursor-pointer" 
                      onclick="window.togglePinSidebar()" 
                      title="${isPinned ? 'Unpin Sidebar (Auto-hide on navigate)' : 'Pin Sidebar (Keep visible)'}">
                <span class="material-symbols-outlined text-[17px] ${isPinned ? 'rotate-45' : ''}">push_pin</span>
              </button>

              <!-- Hide HUD Button -->
              <button class="p-1.5 rounded-lg border-1.5 border-[#33272a] bg-[#fffffe] hover:bg-[#ff8ba7] text-[#33272a] shadow-[1px_1px_0px_#33272a] transition-all cursor-pointer" 
                      onclick="window.closeFloatingSidebar()"
                      title="Hide Navigation HUD (ESC)">
                <span class="material-symbols-outlined text-[18px]">dock_to_left</span>
              </button>
            </div>
          </div>

          <!-- Technical HUD Status Strip -->
          <div class="flex items-center justify-between mt-3 pt-2 border-t border-[#33272a]/20 text-[10px] font-mono">
            <span class="text-[#594a4e] font-bold">// FLOATING HUD DOCK</span>
            <span class="flex items-center gap-1 text-[#5c2438] font-bold">
              <span class="w-1.5 h-1.5 rounded-full bg-[#c3f0ca] border border-[#33272a] animate-pulse"></span>
              SYS_ACTIVE
            </span>
          </div>
        </div>

        <!-- Navigation Links with Tactile Cybercore Paper Buttons -->
        <nav class="flex flex-col gap-2 px-4 py-4">
          ${navItems.map(item => {
            const isActive = currentPath === item.id;
            const activeClasses = isActive
              ? 'cyber-btn-pink shadow-[3px_3px_0px_#33272a] translate-x-1'
              : 'text-[#594a4e] hover:text-[#33272a] hover:bg-[#f2dfd5] border-2 border-transparent hover:border-[#33272a] rounded-xl transition-all duration-150 hover:translate-x-1';

            return `
              <a href="#${item.id}"
                 onclick="event.preventDefault(); window.appNavigate('${item.id}'); if(!window.isSidebarPinned) window.closeFloatingSidebar();"
                 class="flex items-center justify-between px-3.5 py-2.5 font-ds-quilter text-[13px] font-bold ${activeClasses} cursor-pointer group">
                <div class="flex items-center gap-2.5">
                  <span class="material-symbols-outlined text-[20px] ${isActive ? 'text-[#33272a]' : 'text-[#594a4e] group-hover:text-[#33272a]'}">${item.icon}</span>
                  <span>${item.label}</span>
                </div>
                <div class="flex items-center gap-1.5">
                  <span class="font-mono text-[9px] opacity-60">${item.code}</span>
                  ${item.badge && item.badge > 0 ? `
                    <span class="px-2 py-0.5 rounded-full ${isActive ? 'bg-[#33272a] text-[#fffffe]' : 'cyber-badge-berry'} font-mono text-[10px] font-bold">
                      ${item.badge}
                    </span>
                  ` : ''}
                </div>
              </a>
            `;
          }).join('')}
        </nav>
      </div>

      <!-- Bottom Edge Node Status Card (Paper Surface + Cyber Borders) -->
      <div class="p-3.5 m-3.5 rounded-xl bg-[#faeee7] border-2 border-[#33272a] shadow-[3px_3px_0px_#33272a] flex flex-col gap-2.5">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-1.5">
            <span class="w-2.5 h-2.5 rounded-full ${isDemo ? 'bg-[#ff8ba7] border border-[#33272a] animate-pulse' : 'bg-[#c3f0ca] border border-[#33272a] animate-ping'}"></span>
            <span class="font-ds-quilter text-[12px] text-[#33272a] font-bold tracking-tight">ESP32 DevKit V1</span>
          </div>
          ${isDemo ? `
            <span class="px-2 py-0.5 rounded cyber-badge-pink text-[9px] font-mono font-bold uppercase">
              SIM DEMO
            </span>
          ` : `
            <span class="px-2 py-0.5 rounded cyber-badge-mint text-[9px] font-mono font-bold uppercase">
              LIVE ESP32
            </span>
          `}
        </div>
        
        <div class="flex flex-col gap-1 text-[11px] font-mono text-[#594a4e] pt-1.5 border-t border-[#33272a]/20">
          <div class="flex items-center justify-between">
            <span class="text-[#594a4e]">Telemetry Feed</span>
            <span class="text-[#33272a] font-bold">${isDemo ? 'Loop Sim' : '115200 Baud'}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-[#594a4e]">Logic Level</span>
            <span class="text-[#5c2438] font-bold">3.3V LVTTL</span>
          </div>
        </div>

        <div class="flex items-center justify-between bg-[#fffffe] px-2.5 py-1.5 rounded-lg border border-[#33272a]">
          <span class="font-mono text-[10px] text-[#594a4e]">FreeRTOS Task</span>
          <span class="inline-flex items-center gap-1 px-2 py-0.2 rounded text-[9px] font-mono font-bold text-[#33272a] bg-[#c3f0ca] border border-[#33272a]">
            ● TICK_OK
          </span>
        </div>

        <!-- Quick Hide HUD Action -->
        <button onclick="window.closeFloatingSidebar()" 
                class="w-full py-2 px-3 rounded-lg bg-[#fffffe] hover:bg-[#ff8ba7] border border-[#33272a] text-[#33272a] font-ds-quilter text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all shadow-[1px_1px_0px_#33272a] cursor-pointer">
          <span class="material-symbols-outlined text-[15px]">keyboard_double_arrow_left</span>
          <span>HIDE HUD (ESC)</span>
        </button>
      </div>

    </aside>
  `;
}
