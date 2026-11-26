// Test all 7 pages for clean compilation and rendering in Node
global.window = {
  location: { hash: '#overview' },
  isSidebarPinned: false,
  print: () => {}
};
global.document = {
  getElementById: () => null,
  addEventListener: () => {},
  querySelector: () => null
};

async function testAll() {
  console.log('Testing page rendering in ESM...');

  const { renderDashboard } = await import('./src/pages/Dashboard.js');
  const { renderMonitoring } = await import('./src/pages/Monitoring.js');
  const { renderAlerts } = await import('./src/pages/Alerts.js');
  const { renderAssistant } = await import('./src/pages/Assistant.js');
  const { renderFarmManagement } = await import('./src/pages/FarmManagement.js');
  const { renderDevices } = await import('./src/pages/Devices.js');
  const { renderArchitecture } = await import('./src/pages/Architecture.js');
  const { renderSettingsPage } = await import('./src/pages/Settings.js');
  const { renderSidebar } = await import('./src/components/Sidebar.js');
  const { renderHeader } = await import('./src/components/Header.js');
  const { sensorService } = await import('./src/services/sensorService.js');

  const state = {
    sensor: sensorService.getLatestTelemetry(),
    hardwareState: sensorService.getHardwareState(),
    packetBuffer: sensorService.getPacketBuffer(),
    uartLogs: sensorService.getUartLogs(),
    isPaused: false,
    activeFaultState: 'normal',
    pollingRateMs: 1000,
    pendingAlerts: 2
  };

  const pages = [
    { name: 'Dashboard (Overview)', fn: () => renderDashboard(state) },
    { name: 'Live Monitoring', fn: () => renderMonitoring(state) },
    { name: 'AI Risk & Alerts', fn: () => renderAlerts(state) },
    { name: 'Poultry AI Assistant', fn: () => renderAssistant(state) },
    { name: 'Farm Management', fn: () => renderFarmManagement(state) },
    { name: 'Devices & Sensors', fn: () => renderDevices(state) },
    { name: 'System Architecture', fn: () => renderArchitecture(state) },
    { name: 'Settings & Hardware Bridge', fn: () => renderSettingsPage(state) },
    { name: 'Sidebar Component', fn: () => renderSidebar('overview', 2, state.hardwareState, false, true) },
    { name: 'Header Component', fn: () => renderHeader(state.hardwareState, 2, false) }
  ];

  let passed = 0;
  for (const page of pages) {
    try {
      const html = page.fn();
      if (typeof html === 'string' && html.length > 50) {
        console.log(`[PASS] ${page.name} rendered successfully (${html.length} chars)`);
        passed++;
      } else {
        console.error(`[FAIL] ${page.name} returned empty string`);
      }
    } catch (err) {
      console.error(`[ERROR] ${page.name} crashed:`, err);
    }
  }

  console.log(`\nVerification Result: ${passed}/${pages.length} components passed.`);
  process.exit(passed === pages.length ? 0 : 1);
}

testAll();
