// AvianPulse IoT - Centralized Configuration & ESP32 Bridge Settings
// Single source of truth for hardware addresses, endpoints, and telemetry timing

export const DEFAULT_CONFIG = {
  // Primary ESP32 Hardware Address
  esp32Host: '10.173.146.135',
  esp32Port: 80,
  esp32Protocol: 'http',
  esp32DataEndpoint: '/data',
  
  // Polling Cadence (Default 2500ms cadence as specified)
  pollingIntervalMs: 2500,
  staleThresholdMs: 6000,
  disconnectThresholdMs: 9000,
  
  // Operating Mode: 'live' (real ESP32) | 'demo' (FreeRTOS emulation)
  mode: 'live',
  
  // Transport Mode:
  // 'auto': tries direct fetch first (no CORS preflight headers), auto-falls back to reverse proxy if needed
  // 'proxy': routes via local Node.js server (/api/esp32/proxy)
  // 'direct': browser fetches directly from http://10.173.146.135/data
  transport: 'auto',

  // Sensor Calibration Defaults
  tempOffset: 0.0,
  humidityOffset: 0.0,
  waterTankHeightCm: 120.0,
  feedSiloHeightCm: 200.0,

  // Environmental Norms & Comfort Envelope (Broiler Day 28)
  tempTargetMin: 24.0,
  tempTargetMax: 31.0,
  tempCriticalMax: 33.0,
  humidityTargetMin: 50.0,
  humidityTargetMax: 70.0,
  humidityCriticalMax: 75.0
};

class ConfigManager {
  constructor() {
    this.config = { ...DEFAULT_CONFIG };
    this.loadFromStorage();
  }

  loadFromStorage() {
    if (typeof localStorage === 'undefined') return;
    try {
      const savedHost = localStorage.getItem('avianpulse_esp32_host');
      const savedMode = localStorage.getItem('avianpulse_mode');
      const savedInterval = localStorage.getItem('avianpulse_poll_interval');
      const savedTransport = localStorage.getItem('avianpulse_transport');
      const savedTempOffset = localStorage.getItem('avianpulse_temp_offset');
      const savedHumOffset = localStorage.getItem('avianpulse_hum_offset');
      const savedTankHeight = localStorage.getItem('avianpulse_tank_height');

      if (savedHost) {
        const cleanedHost = savedHost.replace(/^https?:\/\//i, '').replace(/\/.*$/, '').trim();
        if (cleanedHost === '10.91.184.135') {
          this.config.esp32Host = '10.173.146.135';
          localStorage.setItem('avianpulse_esp32_host', '10.173.146.135');
        } else {
          this.config.esp32Host = cleanedHost;
        }
      }
      if (savedMode && (savedMode === 'live' || savedMode === 'demo')) this.config.mode = savedMode;
      if (savedInterval && !isNaN(+savedInterval)) this.config.pollingIntervalMs = Math.max(1000, Math.min(60000, +savedInterval));
      if (savedTransport && (savedTransport === 'auto' || savedTransport === 'proxy' || savedTransport === 'direct')) {
        this.config.transport = savedTransport;
      }
      if (savedTempOffset && !isNaN(+savedTempOffset)) this.config.tempOffset = +savedTempOffset;
      if (savedHumOffset && !isNaN(+savedHumOffset)) this.config.humidityOffset = +savedHumOffset;
      if (savedTankHeight && !isNaN(+savedTankHeight)) this.config.waterTankHeightCm = +savedTankHeight;
    } catch (e) {
      console.warn('Failed to load config from localStorage:', e);
    }
  }

  get() {
    return { ...this.config };
  }

  getEsp32BaseUrl() {
    return `${this.config.esp32Protocol}://${this.config.esp32Host}${this.config.esp32Port === 80 ? '' : ':' + this.config.esp32Port}`;
  }

  getEsp32DataUrl() {
    return `${this.getEsp32BaseUrl()}${this.config.esp32DataEndpoint}`;
  }

  getProxyUrl() {
    return `/api/esp32/proxy?target=${encodeURIComponent(this.getEsp32DataUrl())}`;
  }

  setEsp32Host(host) {
    if (!host) return this.config.esp32Host;
    const cleanHost = host.replace(/^https?:\/\//i, '').replace(/\/.*$/, '').replace(/:80$/, '').trim();
    this.update({ esp32Host: cleanHost });
    return cleanHost;
  }

  update(partial) {
    this.config = { ...this.config, ...partial };
    if (typeof localStorage !== 'undefined') {
      try {
        if (partial.esp32Host !== undefined) localStorage.setItem('avianpulse_esp32_host', this.config.esp32Host);
        if (partial.mode !== undefined) localStorage.setItem('avianpulse_mode', this.config.mode);
        if (partial.pollingIntervalMs !== undefined) localStorage.setItem('avianpulse_poll_interval', String(this.config.pollingIntervalMs));
        if (partial.transport !== undefined) localStorage.setItem('avianpulse_transport', this.config.transport);
        if (partial.tempOffset !== undefined) localStorage.setItem('avianpulse_temp_offset', String(this.config.tempOffset));
        if (partial.humidityOffset !== undefined) localStorage.setItem('avianpulse_hum_offset', String(this.config.humidityOffset));
        if (partial.waterTankHeightCm !== undefined) localStorage.setItem('avianpulse_tank_height', String(this.config.waterTankHeightCm));
      } catch (e) {
        console.warn('Failed to save config to localStorage:', e);
      }
    }
    return { ...this.config };
  }

  reset() {
    this.config = { ...DEFAULT_CONFIG };
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.removeItem('avianpulse_esp32_host');
        localStorage.removeItem('avianpulse_mode');
        localStorage.removeItem('avianpulse_poll_interval');
        localStorage.removeItem('avianpulse_transport');
        localStorage.removeItem('avianpulse_temp_offset');
        localStorage.removeItem('avianpulse_hum_offset');
        localStorage.removeItem('avianpulse_tank_height');
      } catch (e) {}
    }
    return { ...this.config };
  }
}

export const appConfig = new ConfigManager();
