// AvianPulse IoT - Poultry AI Assistant Page
// Cybercore & Paper Texture with Aurine (Luxury Serif) & DS quilter Typography
// Real-time veterinary heuristics, microclimate analysis, and ESP32 hardware troubleshooting

import { aiService } from '../services/aiService.js';
import { sensorService } from '../services/sensorService.js';
import { showToast } from '../components/Toast.js';

// Markdown parser helper for AI chat responses
function renderMarkdown(text) {
  if (!text) return '';

  let html = text
    // Escape basic HTML
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Code blocks (```language ... ```)
  html = html.replace(/```([a-z0-9_-]*)\n([\s\S]*?)```/gi, (match, lang, code) => {
    return `<div class="my-3 rounded-lg overflow-hidden border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a] bg-[#221719] text-[#faeee7]">
      <div class="px-3 py-1 bg-[#33272a] text-[10px] font-mono text-[#ff8ba7] font-bold uppercase flex justify-between items-center">
        <span>${lang || 'CODE'}</span>
        <button onclick="window.copyCodeBlock(this)" class="hover:text-white transition-colors cursor-pointer text-[10px]">Copy</button>
      </div>
      <pre class="p-3 font-mono text-[11px] overflow-x-auto custom-scrollbar"><code>${code.trim()}</code></pre>
    </div>`;
  });

  // Inline code (`...`)
  html = html.replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-[#faeee7] border border-[#33272a] font-mono text-[11px] text-[#5c2438] font-bold">$1</code>');

  // Headers (###, ##, #)
  html = html.replace(/^### (.*$)/gim, '<h4 class="font-aurine text-[16px] text-[#33272a] font-bold mt-3 mb-1.5">$1</h4>');
  html = html.replace(/^## (.*$)/gim, '<h3 class="font-aurine text-[18px] text-[#33272a] font-bold mt-4 mb-2 pb-1 border-b border-[#33272a]/20">$1</h3>');
  html = html.replace(/^# (.*$)/gim, '<h2 class="font-aurine text-[20px] text-[#33272a] font-bold mt-4 mb-2">$1</h2>');

  // Bold & Italic
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-bold text-[#33272a]">$1</strong>');
  html = html.replace(/\*([^*]+)\*/g, '<em class="italic text-[#594a4e]">$1</em>');

  // Blockquotes (> ...)
  html = html.replace(/^> (.*$)/gim, '<blockquote class="pl-3 py-1 my-2 border-l-3 border-[#ff8ba7] bg-[#faeee7]/60 text-[12px] text-[#594a4e] italic">$1</blockquote>');

  // Unordered list items (- or *)
  html = html.replace(/^\s*[-*]\s+(.*$)/gim, '<li class="flex items-start gap-2 my-1 text-[13px] text-[#594a4e]"><span class="w-1.5 h-1.5 rounded-full bg-[#ff8ba7] border border-[#33272a] shrink-0 mt-1.5"></span><span>$1</span></li>');

  // Numbered list items (1. 2.)
  html = html.replace(/^\s*(\d+)\.\s+(.*$)/gim, '<li class="flex items-start gap-2 my-1 text-[13px] text-[#594a4e]"><span class="font-mono text-[11px] font-bold text-[#5c2438] shrink-0 min-w-[16px]">$1.</span><span>$2</span></li>');

  // Paragraph breaks
  html = html.replace(/\n\n+/g, '<div class="h-2.5"></div>');
  html = html.replace(/\n/g, '<br>');

  return html;
}

export function renderAssistant(state) {
  const chatState = aiService.getState();
  const telemetry = sensorService.getLatestTelemetry();
  const isLive = telemetry.mode === 'live';
  const isConn = isLive && telemetry.deviceConnected;
  const ip = telemetry.ipAddress || '10.173.146.135';

  const distVal = (telemetry.distance !== null && typeof telemetry.distance === 'number') ? telemetry.distance : null;
  const distDisplay = distVal !== null ? `${distVal.toFixed(1)} cm` : 'Sensor Error';
  const distIndicator = telemetry.distanceIndicator || (distVal === null ? 'yellow' : (distVal < 7 ? 'red' : (distVal <= 15 ? 'yellow' : 'blue')));
  const distStatus = telemetry.distanceStatus || (distVal === null ? 'SENSOR ERROR' : (distVal < 7 ? 'CRITICAL' : (distVal <= 15 ? 'WARNING' : 'SAFE')));

  const suggestedQuestions = [
    { text: 'Analyse my current farm conditions.', icon: 'analytics', desc: 'Assess live microclimate and proximity' },
    { text: 'How can I prevent heat stress in chickens?', icon: 'device_thermostat', desc: 'Ventilation & cooling rules' },
    { text: 'What should I do if humidity is too high?', icon: 'humidity_percentage', desc: 'Prevent damp litter and ammonia' },
    { text: 'How can I improve poultry farm ventilation?', icon: 'air', desc: 'Tunnel & pad cooling optimization' },
    { text: 'Explain my current sensor readings.', icon: 'radar', desc: 'DHT22 and HC-SR04 diagnostics' },
    { text: 'Create a daily poultry farm management checklist.', icon: 'checklist', desc: 'Morning, noon & evening schedule' }
  ];

  return `
    <div class="flex flex-col gap-6 w-full max-w-[1600px] mx-auto">
      
      <!-- Top Action & AI System Header (Cyber Glass Card) -->
      <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-6 p-6 sm:p-7 cyber-card-glass cyber-corners">
        <div class="space-y-1">
          <div class="flex items-center gap-2 flex-wrap">
            <h1 class="font-aurine text-[28px] sm:text-[32px] text-[#33272a] font-bold tracking-tight leading-tight flex items-center gap-2.5">
              <span>Poultry AI Assistant &amp; Expert Consultant</span>
            </h1>

            <!-- AI Engine Status Pill -->
            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded ${
              chatState.status.configured ? 'cyber-badge-mint' : 'cyber-badge-blush'
            } text-[10px] font-bold tracking-wide uppercase font-mono">
              <span class="w-2 h-2 rounded-full ${chatState.status.configured ? 'bg-[#1d3d23] animate-pulse' : 'bg-[#e0a800]'}"></span>
              <span>${chatState.status.configured ? `AI ENGINE: ${chatState.status.model.toUpperCase()}` : 'AI ENGINE: GEMINI KEY NEEDED'}</span>
            </span>

            <!-- ESP32 Live Telemetry Link Pill -->
            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded ${
              isConn ? 'cyber-badge-mint' : 'cyber-badge-berry'
            } text-[10px] font-bold tracking-wide uppercase font-mono" id="aiEsp32LinkPill">
              <span class="w-2 h-2 rounded-full ${isConn ? 'bg-[#1d3d23] animate-ping' : 'bg-[#d93845]'}"></span>
              <span>${isConn ? `ESP32 LIVE (${ip})` : 'ESP32 OFFLINE'}</span>
            </span>
          </div>
          <p class="font-body-md text-[#594a4e] text-[13px]">
            Veterinary heuristics, microclimate guidance, and IoT sensor diagnostics powered by Google Gemini and live ESP32 telemetry.
          </p>
        </div>

        <!-- Chat Header Controls -->
        <div class="flex items-center gap-2.5 flex-wrap">
          <!-- Quick Action: Analyse My Farm -->
          <button onclick="window.triggerAiFarmAnalysis()" 
                  class="cyber-btn-pink px-4 py-2 text-xs font-bold font-ds-quilter flex items-center gap-2 shadow-[2px_2px_0px_#33272a] cursor-pointer hover:scale-[1.02] transition-transform"
                  title="Prompt AI to evaluate your live DHT22 and HC-SR04 readings">
            <span class="material-symbols-outlined text-[18px]">smart_toy</span>
            <span>Analyse My Farm</span>
            <span class="w-1.5 h-1.5 rounded-full bg-[#1d3d23] animate-ping"></span>
          </button>

          <!-- Clear Conversation Button -->
          <button onclick="window.clearAiChat()" 
                  class="cyber-btn-white px-3 py-2 text-xs font-bold font-ds-quilter flex items-center gap-1.5 shadow-[2px_2px_0px_#33272a] cursor-pointer"
                  title="Reset and clear current chat history">
            <span class="material-symbols-outlined text-[16px] text-[#594a4e]">delete_sweep</span>
            <span>Clear Chat</span>
          </button>
        </div>
      </div>

      <!-- Live ESP32 Sensor Telemetry Ribbon (Context Injected Into AI Prompt) -->
      <div class="p-3.5 rounded-xl bg-[#fffffe] border-2 border-[#33272a] shadow-[3px_3px_0px_#33272a] flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div class="flex items-center gap-2 text-xs font-mono font-bold text-[#33272a]">
          <span class="w-2.5 h-2.5 rounded-full ${isConn ? 'bg-[#c3f0ca]' : 'bg-[#ff8ba7]'} border border-[#33272a]"></span>
          <span>LIVE HARDWARE SNAPSHOT:</span>
          <span class="text-[#594a4e] font-normal">(${isConn ? `Polled at ${telemetry.lastSuccessfulTime || 'just now'}` : 'Live device disconnected'})</span>
        </div>

        <div class="flex items-center gap-3 text-xs font-mono flex-wrap">
          <div class="flex items-center gap-1.5 bg-[#faeee7] px-2.5 py-1 rounded border border-[#33272a]">
            <span class="text-[#594a4e]">Temp:</span>
            <span class="font-bold text-[#33272a]">${telemetry.temperature !== null ? `${telemetry.temperature}°C` : '--'}</span>
          </div>

          <div class="flex items-center gap-1.5 bg-[#faeee7] px-2.5 py-1 rounded border border-[#33272a]">
            <span class="text-[#594a4e]">Humidity:</span>
            <span class="font-bold text-[#33272a]">${telemetry.humidity !== null ? `${telemetry.humidity}%` : '--'}</span>
          </div>

          <div class="flex items-center gap-1.5 bg-[#faeee7] px-2.5 py-1 rounded border border-[#33272a]">
            <span class="text-[#594a4e]">Distance:</span>
            <span class="font-bold text-[#33272a]">${distDisplay}</span>
            <span class="px-1.5 py-0.2 rounded text-[9px] font-bold ${
              distIndicator === 'red' ? 'bg-[#d93845] text-white' : (distIndicator === 'yellow' ? 'bg-[#e0a800] text-black' : 'bg-[#2563eb] text-white')
            }">${distStatus}</span>
          </div>

          <div class="flex items-center gap-1.5 bg-[#faeee7] px-2.5 py-1 rounded border border-[#33272a]">
            <span class="text-[#594a4e]">Buzzer:</span>
            <span class="font-bold ${telemetry.buzzerON ? 'text-[#d93845] animate-pulse' : 'text-[#1d3d23]'}">${telemetry.buzzerON ? 'ON' : 'OFF'}</span>
          </div>

          <div class="flex items-center gap-1.5 bg-[#faeee7] px-2.5 py-1 rounded border border-[#33272a]">
            <span class="text-[#594a4e]">Status:</span>
            <span class="font-bold text-[#33272a]">${telemetry.status || 'NORMAL'}</span>
          </div>
        </div>
      </div>

      <!-- Main Chat Area Container (Cyber Card) -->
      <div class="cyber-card p-4 sm:p-6 flex flex-col justify-between bg-[#fffffe] border-2 border-[#33272a] shadow-[4px_4px_0px_#33272a] min-h-[620px]">
        
        <!-- Messages Scroll Stream -->
        <div id="aiChatStream" class="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-4 pr-1 sm:pr-2 max-h-[580px] min-h-[380px] pb-4">
          
          <!-- AI Welcome Card (Always visible at the top) -->
          <div class="p-4 sm:p-5 rounded-xl bg-[#faeee7] border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a] flex items-start gap-3.5">
            <div class="w-10 h-10 rounded-xl bg-[#ff8ba7] border-2 border-[#33272a] shadow-[1px_1px_0px_#33272a] flex items-center justify-center text-[#33272a] shrink-0 mt-0.5">
              <span class="material-symbols-outlined text-[22px]">smart_toy</span>
            </div>
            <div class="flex-1 space-y-2">
              <div class="flex items-center justify-between flex-wrap gap-1">
                <span class="font-ds-quilter text-[13px] font-bold text-[#33272a]">Poultry AI Assistant</span>
                <span class="font-mono text-[10px] text-[#594a4e]">AvianPulse Expert Agent</span>
              </div>
              <p class="font-body-md text-[13px] text-[#33272a] leading-relaxed">
                Hello! I'm your Poultry AI Assistant. I can help you understand your farm's sensor readings, troubleshoot monitoring problems, and provide practical poultry management recommendations. How can I help you today?
              </p>
              <div class="pt-1 flex items-center gap-3 text-[10px] font-mono text-[#5c2438] flex-wrap">
                <span>• Environmental Heuristics</span>
                <span>• Heat Stress Prevention</span>
                <span>• HC-SR04 &amp; DHT22 Troubleshooting</span>
                <span>• Biosecurity Checklists</span>
              </div>
            </div>
          </div>

          <!-- Suggested Questions Cards Grid (Shown when conversation is fresh or has few messages) -->
          ${chatState.messages.length <= 1 ? `
            <div class="my-2 space-y-2" id="suggestedQuestionsContainer">
              <span class="font-ds-quilter text-xs uppercase font-bold text-[#594a4e] tracking-wider block">Suggested Questions &amp; Operations:</span>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                ${suggestedQuestions.map(q => `
                  <button onclick="window.sendAiSuggestedQuestion('${q.text.replace(/'/g, "\\'")}')" 
                          class="p-3 text-left rounded-xl bg-[#fffffe] hover:bg-[#faeee7] border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a] transition-all hover:translate-x-0.5 hover:translate-y-0.5 cursor-pointer group flex items-start gap-2.5">
                    <span class="material-symbols-outlined text-[20px] text-[#ff8ba7] group-hover:text-[#5c2438] shrink-0 mt-0.5 transition-colors">${q.icon}</span>
                    <div class="flex flex-col">
                      <span class="font-ds-quilter text-xs font-bold text-[#33272a] leading-tight">${q.text}</span>
                      <span class="font-mono text-[10px] text-[#594a4e] mt-0.5">${q.desc}</span>
                    </div>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Rendered Messages History -->
          ${chatState.messages.map(msg => {
            const isUser = msg.role === 'user';
            
            if (isUser) {
              return `
                <div class="flex flex-col items-end gap-1 max-w-[85%] self-end">
                  <div class="flex items-center gap-1.5 text-[10px] font-mono text-[#594a4e] pr-1">
                    <span class="font-bold text-[#33272a]">You</span>
                    <span>•</span>
                    <span>${msg.timestamp}</span>
                  </div>
                  
                  <div class="p-3.5 sm:p-4 rounded-2xl rounded-tr-none bg-[#ffc6c7] border-2 border-[#33272a] shadow-[3px_3px_0px_#33272a] text-[#33272a] font-body-md text-[13px] leading-relaxed">
                    ${msg.text.replace(/\n/g, '<br>')}

                    ${msg.sensorSnapshot ? `
                      <div class="mt-2.5 pt-2 border-t border-[#33272a]/20 text-[10px] font-mono text-[#5c2438] bg-[#faeee7] p-2 rounded-lg border border-[#33272a]/30">
                        <span class="font-bold block">Attached Live Sensor Snapshot:</span>
                        <span>Temp: ${msg.sensorSnapshot.temperature !== null ? `${msg.sensorSnapshot.temperature}°C` : '--'} | Humidity: ${msg.sensorSnapshot.humidity !== null ? `${msg.sensorSnapshot.humidity}%` : '--'} | Distance: ${msg.sensorSnapshot.distance !== null ? `${msg.sensorSnapshot.distance}cm` : '--'} | Status: ${msg.sensorSnapshot.status}</span>
                      </div>
                    ` : ''}
                  </div>
                </div>
              `;
            }

            // AI Model Bubble
            return `
              <div class="flex items-start gap-3 max-w-[90%] self-start" id="${msg.id}">
                <div class="w-8 h-8 rounded-lg ${msg.isError ? 'bg-[#ffd5d8] text-[#d93845]' : 'bg-[#c3f0ca] text-[#1d3d23]'} border-1.5 border-[#33272a] flex items-center justify-center shrink-0 mt-1 shadow-[1px_1px_0px_#33272a]">
                  <span class="material-symbols-outlined text-[18px]">${msg.isError ? 'error' : 'smart_toy'}</span>
                </div>

                <div class="flex flex-col gap-1 flex-1">
                  <div class="flex items-center justify-between gap-2 pl-1">
                    <div class="flex items-center gap-1.5 text-[10px] font-mono">
                      <span class="font-bold text-[#33272a]">Poultry AI Assistant</span>
                      <span class="text-[#594a4e]">•</span>
                      <span class="text-[#594a4e]">${msg.timestamp}</span>
                      ${msg.model ? `<span class="px-1.5 py-0.2 rounded bg-[#faeee7] border border-[#33272a] text-[9px] font-bold text-[#5c2438]">${msg.model}</span>` : ''}
                    </div>

                    ${!msg.isError ? `
                      <button onclick="window.copyAiMessage('${msg.id}')" 
                              class="text-[10px] font-mono text-[#594a4e] hover:text-[#33272a] inline-flex items-center gap-1 cursor-pointer"
                              title="Copy response to clipboard">
                        <span class="material-symbols-outlined text-[14px]">content_copy</span>
                        <span>Copy</span>
                      </button>
                    ` : ''}
                  </div>

                  <div class="p-4 sm:p-5 rounded-2xl rounded-tl-none ${
                    msg.isError ? 'bg-[#ffd5d8] border-2 border-[#d93845]' : 'bg-[#fffffe] border-2 border-[#33272a]'
                  } shadow-[3px_3px_0px_#33272a] text-[#33272a] text-[13px] leading-relaxed">
                    
                    ${msg.isError ? `
                      <div class="space-y-2">
                        <div class="flex items-center gap-2 font-ds-quilter font-bold text-[#d93845]">
                          <span class="material-symbols-outlined text-[18px]">warning</span>
                          <span>${msg.errorCode === 'MISSING_API_KEY' ? 'Gemini API Key Required' : 'AI Communication Error'}</span>
                        </div>
                        <p class="text-[12px] text-[#4a1216]">${msg.text}</p>
                        ${msg.instructions ? `
                          <div class="p-3 bg-[#fffffe] rounded-lg border border-[#d93845] space-y-1 text-[11px] font-mono text-[#33272a]">
                            <span class="font-bold block text-[#5c2438]">Quick Setup Instructions:</span>
                            ${msg.instructions.map(inst => `<div>${inst}</div>`).join('')}
                          </div>
                        ` : ''}
                      </div>
                    ` : `
                      <div class="ai-rendered-content text-[#33272a]">
                        ${renderMarkdown(msg.text)}
                      </div>
                    `}
                  </div>
                </div>
              </div>
            `;
          }).join('')}

          <!-- Typing Indicator Animation (Shown while AI is generating) -->
          ${chatState.isGenerating ? `
            <div id="aiTypingIndicator" class="flex items-center gap-3 self-start max-w-[80%] pl-1">
              <div class="w-8 h-8 rounded-lg bg-[#ff8ba7] border-1.5 border-[#33272a] flex items-center justify-center shrink-0 shadow-[1px_1px_0px_#33272a] animate-pulse">
                <span class="material-symbols-outlined text-[18px]">psychology</span>
              </div>
              <div class="px-4 py-3 rounded-2xl rounded-tl-none bg-[#faeee7] border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a] flex items-center gap-2">
                <span class="text-xs font-mono font-bold text-[#33272a]">AI Assistant is evaluating...</span>
                <span class="w-2 h-2 rounded-full bg-[#ff8ba7] border border-[#33272a] animate-bounce"></span>
                <span class="w-2 h-2 rounded-full bg-[#c3f0ca] border border-[#33272a] animate-bounce" style="animation-delay: 0.15s"></span>
                <span class="w-2 h-2 rounded-full bg-[#33272a] animate-bounce" style="animation-delay: 0.3s"></span>
              </div>
            </div>
          ` : ''}

        </div>

        <!-- Chat Input & Live Toggle Bar -->
        <div class="mt-4 pt-3 border-t-2 border-[#33272a] flex flex-col gap-2.5">
          
          <!-- Options Strip: Attach Sensor Data Toggle & Status -->
          <div class="flex items-center justify-between text-xs font-mono text-[#594a4e] flex-wrap gap-2 px-1">
            <label class="flex items-center gap-2 cursor-pointer select-none">
              <input type="checkbox" id="aiAttachSensorToggle" checked 
                     class="w-4 h-4 rounded border-2 border-[#33272a] text-[#ff8ba7] focus:ring-0 cursor-pointer">
              <span class="text-[11px] font-bold text-[#33272a]">Attach live ESP32 sensor telemetry to prompt</span>
            </label>

            <span class="text-[10px] text-[#594a4e]">
              Press <kbd class="px-1.5 py-0.5 rounded bg-[#faeee7] border border-[#33272a] font-mono font-bold text-[#33272a]">Enter</kbd> to send, <kbd class="px-1.5 py-0.5 rounded bg-[#faeee7] border border-[#33272a] font-mono font-bold text-[#33272a]">Shift + Enter</kbd> for newline
            </span>
          </div>

          <!-- Input Box & Send Button -->
          <div class="flex items-center gap-2">
            <div class="relative flex-1">
              <textarea id="aiMessageInput" 
                        rows="2" 
                        placeholder="Ask about broiler health, heat stress prevention, ventilation, or enter 'Analyse my farm'..." 
                        class="w-full px-3.5 py-2.5 bg-[#faeee7] border-2 border-[#33272a] rounded-xl font-sans text-sm text-[#33272a] placeholder-[#594a4e]/60 shadow-[2px_2px_0px_#33272a] focus:outline-none focus:border-[#ff8ba7] resize-none"
                        onkeydown="window.handleAiInputKey(event)"></textarea>
            </div>

            <button id="aiSendBtn" 
                    onclick="window.sendAiMessage()" 
                    ${chatState.isGenerating ? 'disabled' : ''}
                    class="cyber-btn-pink h-[54px] px-5 flex items-center justify-center gap-1.5 rounded-xl font-ds-quilter font-bold text-xs shadow-[3px_3px_0px_#33272a] cursor-pointer hover:scale-[1.02] active:translate-x-0.5 active:translate-y-0.5 transition-all disabled:opacity-50 disabled:pointer-events-none">
              <span class="material-symbols-outlined text-[20px]">${chatState.isGenerating ? 'sync' : 'send'}</span>
              <span class="hidden sm:inline">${chatState.isGenerating ? 'Thinking...' : 'Send'}</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  `;
}

// Global Window Event Handlers for Assistant Page
window.sendAiMessage = function() {
  const input = document.getElementById('aiMessageInput');
  const toggle = document.getElementById('aiAttachSensorToggle');
  if (!input) return;

  const text = input.value.trim();
  if (!text) return;

  const attachSensor = toggle ? toggle.checked : true;
  input.value = '';

  // Trigger send in aiService
  aiService.sendMessage(text, { includeSensorData: attachSensor });

  // Re-render active page to reflect user message immediately
  if (window.appInstance) {
    window.appInstance.renderActivePage();
    window.scrollChatToBottom();
  }
};

window.sendAiSuggestedQuestion = function(questionText) {
  const toggle = document.getElementById('aiAttachSensorToggle');
  const attachSensor = toggle ? toggle.checked : true;

  aiService.sendMessage(questionText, { includeSensorData: attachSensor });

  if (window.appInstance) {
    window.appInstance.renderActivePage();
    window.scrollChatToBottom();
  }
};

window.triggerAiFarmAnalysis = function() {
  showToast('Analysing Farm Conditions...', 'Retrieving latest ESP32 telemetry registers and consulting AI...', 'info');
  aiService.analyzeCurrentFarm();

  if (window.appInstance) {
    window.appInstance.renderActivePage();
    window.scrollChatToBottom();
  }
};

window.clearAiChat = function() {
  if (confirm('Are you sure you want to clear your AI chat history?')) {
    aiService.clearHistory();
    showToast('Chat History Cleared', 'Conversation history has been reset.', 'info');
    if (window.appInstance) {
      window.appInstance.renderActivePage();
    }
  }
};

window.handleAiInputKey = function(event) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    window.sendAiMessage();
  }
};

window.scrollChatToBottom = function() {
  setTimeout(() => {
    const stream = document.getElementById('aiChatStream');
    if (stream) {
      stream.scrollTop = stream.scrollHeight;
    }
  }, 50);
};

window.copyAiMessage = function(msgId) {
  const container = document.getElementById(msgId);
  if (!container) return;

  const textEl = container.querySelector('.ai-rendered-content');
  const textToCopy = textEl ? textEl.innerText : container.innerText;

  navigator.clipboard.writeText(textToCopy).then(() => {
    showToast('Response Copied', 'AI response copied to clipboard.', 'success');
  }).catch(err => {
    showToast('Copy Failed', 'Could not copy response to clipboard.', 'warning');
  });
};

window.copyCodeBlock = function(btn) {
  const pre = btn.closest('.my-3').querySelector('pre code');
  if (pre) {
    navigator.clipboard.writeText(pre.innerText).then(() => {
      btn.innerText = 'Copied!';
      setTimeout(() => { btn.innerText = 'Copy'; }, 1500);
    });
  }
};

