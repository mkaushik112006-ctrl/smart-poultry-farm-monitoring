// AvianPulse IoT - AI Assistant Service
// Manages conversation state, multi-turn history, and backend communication with Google Gemini API

import { sensorService } from './sensorService.js';

const STORAGE_KEY = 'avianpulse_ai_chat_history_v1';

function getApiBaseUrl() {
  if (typeof window !== 'undefined' && (window.location.port === '5500' || window.location.port === '5173')) {
    return 'http://localhost:3000';
  }
  return '';
}

class AiService {
  constructor() {
    this.messages = [];
    this.isGenerating = false;
    this.subscribers = new Set();
    this.status = {
      configured: false,
      model: 'gemini-2.5-flash',
      checked: false,
      lastError: null
    };

    this.loadHistory();
    this.checkBackendStatus();
  }

  loadHistory() {
    if (typeof sessionStorage !== 'undefined') {
      try {
        const saved = sessionStorage.getItem(STORAGE_KEY);
        if (saved) {
          this.messages = JSON.parse(saved);
        }
      } catch (e) {
        console.warn('Failed to load chat history from sessionStorage:', e);
      }
    }
  }

  saveHistory() {
    if (typeof sessionStorage !== 'undefined') {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(this.messages));
      } catch (e) {
        console.warn('Failed to save chat history to sessionStorage:', e);
      }
    }
  }

  subscribe(callback) {
    this.subscribers.add(callback);
    callback(this.getState());
    return () => this.subscribers.delete(callback);
  }

  notify() {
    const state = this.getState();
    this.subscribers.forEach(cb => {
      try {
        cb(state);
      } catch (err) {
        console.error('AI subscriber error:', err);
      }
    });
  }

  getState() {
    return {
      messages: [...this.messages],
      isGenerating: this.isGenerating,
      status: { ...this.status }
    };
  }

  async checkBackendStatus() {
    try {
      const res = await fetch(`${getApiBaseUrl()}/api/ai/status`);
      if (res.ok) {
        const data = await res.json();
        this.status = {
          configured: !!data.configured,
          model: data.model || 'gemini-2.5-flash',
          checked: true,
          lastError: null
        };
        this.notify();
      }
    } catch (err) {
      this.status.checked = true;
      this.status.lastError = err.message;
      this.notify();
    }
  }

  clearHistory() {
    this.messages = [];
    if (typeof sessionStorage !== 'undefined') {
      try {
        sessionStorage.removeItem(STORAGE_KEY);
      } catch (e) {}
    }
    this.notify();
  }

  formatTimestamp() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  getLiveSensorSnapshot() {
    const telemetry = sensorService.getLatestTelemetry();
    const config = sensorService.config || {};
    const isLive = telemetry.mode === 'live';
    const isConnected = telemetry.deviceConnected && isLive;

    return {
      mode: telemetry.mode || 'live',
      deviceConnected: isConnected,
      ipAddress: config.esp32Host || '10.173.146.135',
      temperature: telemetry.temperature,
      humidity: telemetry.humidity,
      distance: telemetry.distance,
      distanceStatus: telemetry.distanceStatus || 'UNKNOWN',
      distanceIndicator: telemetry.distanceIndicator || 'yellow',
      distanceSensorOK: telemetry.distanceSensorOK !== false,
      sensorOK: telemetry.sensorOK !== false,
      chickenDetected: !!telemetry.chickenDetected,
      chickenTooClose: !!telemetry.chickenTooClose,
      buzzerON: !!telemetry.buzzerON,
      status: telemetry.status || 'NORMAL',
      lastUpdated: telemetry.lastUpdated || new Date().toISOString(),
      timestamp: telemetry.lastSuccessfulTime || new Date().toLocaleTimeString(),
      latencyMs: telemetry.latencyMs || null
    };
  }

  async sendMessage(userText, options = {}) {
    const text = (userText || '').trim();
    if (!text || this.isGenerating) return;

    const includeSensorData = options.includeSensorData !== false;
    const sensorSnapshot = includeSensorData ? this.getLiveSensorSnapshot() : null;

    // Create user message object
    const userMsg = {
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      role: 'user',
      text,
      timestamp: this.formatTimestamp(),
      sensorSnapshot: options.attachSnapshotCard ? sensorSnapshot : null
    };

    this.messages.push(userMsg);
    this.isGenerating = true;
    this.saveHistory();
    this.notify();

    try {
      // Build conversation history payload for multi-turn context (last 10 messages)
      const recentHistory = this.messages.slice(-10, -1).map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        text: m.text
      }));

      const payload = {
        message: text,
        history: recentHistory,
        sensorData: sensorSnapshot
      };

      const response = await fetch(`${getApiBaseUrl()}/api/ai/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        const errorText = data.message || data.error || `HTTP error ${response.status}`;
        const errorMsg = {
          id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          role: 'model',
          isError: true,
          errorCode: data.error || 'API_ERROR',
          text: errorText,
          instructions: data.instructions || null,
          timestamp: this.formatTimestamp()
        };
        this.messages.push(errorMsg);
      } else {
        const aiMsg = {
          id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          role: 'model',
          text: data.reply,
          model: data.model || this.status.model,
          timestamp: this.formatTimestamp(),
          sensorContextUsed: !!sensorSnapshot
        };
        this.messages.push(aiMsg);
      }
    } catch (err) {
      console.error('Failed to communicate with AI chat endpoint:', err);
      const networkErrorMsg = {
        id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        role: 'model',
        isError: true,
        errorCode: 'NETWORK_ERROR',
        text: `Unable to connect to AvianPulse AI backend server: ${err.message}. Please ensure the Node.js server is running ('node server.js').`,
        timestamp: this.formatTimestamp()
      };
      this.messages.push(networkErrorMsg);
    } finally {
      this.isGenerating = false;
      this.saveHistory();
      this.notify();
    }
  }

  async analyzeCurrentFarm() {
    const snapshot = this.getLiveSensorSnapshot();

    let query = '';
    if (!snapshot.deviceConnected) {
      query = 'Please analyse my current poultry farm monitoring status. Note that the physical ESP32 device appears to be currently disconnected or offline. Explain what potential risks exist when monitoring is offline and suggest step-by-step troubleshooting to re-establish ESP32 telemetry.';
    } else {
      query = `Please perform a thorough, professional environmental and proximity analysis of my poultry shed using these current live ESP32 sensor readings:\n` +
        `- Temperature: ${snapshot.temperature !== null ? `${snapshot.temperature}°C` : 'Null (Sensor Disconnected)'}\n` +
        `- Relative Humidity: ${snapshot.humidity !== null ? `${snapshot.humidity}% RH` : 'Null (Sensor Disconnected)'}\n` +
        `- HC-SR04 Proximity Distance: ${snapshot.distance !== null ? `${snapshot.distance} cm` : 'Null (Sensor Error)'}\n` +
        `- Distance Status: ${snapshot.distanceStatus}\n` +
        `- Buzzer Status: ${snapshot.buzzerON ? 'ACTIVE (ON)' : 'OFF'}\n` +
        `- Proximity Detection: ${snapshot.chickenDetected ? 'Object Detected In Range' : 'No Object In Range'}\n` +
        `- Object Too Close (<7cm): ${snapshot.chickenTooClose ? 'YES - CRITICAL PROXIMITY' : 'NO'}\n` +
        `- Overall System Status: ${snapshot.status}\n\n` +
        `Provide a structured breakdown: 1. Current Observations, 2. Microclimate Interpretation, 3. Proximity Barrier Evaluation, 4. Actionable Steps for the Farm Manager, and 5. Veterinary Guidelines if applicable.`;
    }

    return this.sendMessage(query, { includeSensorData: true, attachSnapshotCard: true });
  }
}

export const aiService = new AiService();

