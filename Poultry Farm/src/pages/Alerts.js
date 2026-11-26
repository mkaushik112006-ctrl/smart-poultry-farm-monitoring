// AvianPulse IoT - AI Microclimate Risk & Incident Alerts Page
// Cybercore & Paper Texture with Aurine (Luxury Serif) & DS quilter Typography
// Palette: Background #faeee7 | Headline & Stroke #33272a | Paragraph #594a4e
// Highlight/Button #ff8ba7 | Main #fffffe | Secondary #ffc6c7 | Tertiary #c3f0ca | Mulled Berry #5c2438 | Petal Beige #f2dfd5

import { showToast } from '../components/Toast.js';
import { alertService } from '../services/alertService.js';
import { VULNERABILITY_MATRIX } from '../data/demoData.js';

export function renderAlerts(state) {
  const alerts = alertService.getAlerts();
  const pendingCount = alertService.getPendingCount();

  return `
    <div class="flex flex-col gap-8 w-full max-w-[1600px] mx-auto">
      
      <!-- Academic & Technical Non-Diagnostic Clinical Disclaimer Banner (Cyber Card) -->
      <div class="relative overflow-hidden cyber-card p-5 sm:p-6">
        <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div class="flex items-start gap-3 flex-1">
            <div class="w-10 h-10 rounded-lg bg-[#ff8ba7] border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a] flex items-center justify-center text-[#33272a] shrink-0 mt-0.5">
              <span class="material-symbols-outlined text-[22px]">verified_user</span>
            </div>
            <div class="flex flex-col gap-1">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="px-2 py-0.2 rounded cyber-badge-berry text-[9px] uppercase">
                  Research Prototype • Environmental Risk Estimation Only
                </span>
                <span class="px-2 py-0.2 rounded cyber-badge-mint text-[9px] uppercase">
                  Non-Diagnostic Heuristic
                </span>
                <span class="px-2 py-0.2 rounded cyber-badge-blush text-[9px] uppercase">
                  B.Tech Clinics Demo
                </span>
              </div>
              <p class="font-body-md text-[#594a4e] leading-relaxed mt-1 text-[13px]">
                This system evaluates ambient microclimate stress factors (THI index, humidity saturation, temperature variance) via rule-based veterinary heuristics and an experimental multi-variate risk regression model. It <strong class="text-[#33272a] font-bold">does NOT diagnose avian pathology, viral infections (e.g., Avian Influenza, Newcastle Disease)</strong>, or bacterial outbreaks. Physical flock inspection and laboratory veterinary serology are strictly required.
              </p>
            </div>
          </div>
          <div class="flex items-center gap-2 self-end lg:self-center shrink-0">
            <button class="inline-flex items-center gap-1.5 px-3 py-2 cyber-btn-white text-[12px]"
                    onclick="window.exportAlertsCSV()"
                    type="button">
              <span class="material-symbols-outlined text-[17px] text-[#33272a]">download</span>
              <span>Download Clinical Log (.CSV)</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Active Navigation Breadcrumb & Context Header Bar -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div class="flex flex-col">
          <div class="flex items-center gap-1.5 font-mono text-[11px] text-[#594a4e]">
            <span class="uppercase tracking-widest text-[#5c2438] font-bold">Flock Telemetry Diagnostics</span>
            <span>//</span>
            <span>Day 28 Broiler Cohort (4,200 Birds)</span>
          </div>
          <h1 class="font-aurine text-[28px] sm:text-[32px] text-[#33272a] font-bold tracking-tight">AI Microclimate Risk &amp; Incident Alerts</h1>
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          <div class="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#fffffe] border-1.5 border-[#33272a] shadow-[1px_1px_0px_#33272a] font-mono text-[11px] text-[#33272a]">
            <span class="w-2 h-2 rounded-full bg-[#c3f0ca] border border-[#33272a] animate-pulse"></span>
            <span class="font-bold text-[#1d3d23]">Inference: Nominal</span>
            <span class="text-[#594a4e]">| RF_HEURISTIC v1.4</span>
          </div>
          <div class="px-2.5 py-1 rounded-lg bg-[#faeee7] border border-[#33272a] text-[#594a4e] font-mono text-[11px] font-bold">
            10s Polling Loop
          </div>
        </div>
      </div>

      <!-- Section: High-Level Risk Status & Composite Heuristic Gauge -->
      <div class="grid grid-cols-1 xl:grid-cols-12 gap-5">
        
        <!-- Composite Score Large Card (5 Cols) -->
        <div class="xl:col-span-5 flex flex-col justify-between cyber-card p-6 sm:p-7">
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="font-mono text-[10px] uppercase tracking-wider text-[#5c2438] font-bold">Bio-Security Heuristic Index</span>
              <h2 class="font-aurine text-[20px] text-[#33272a] font-bold mt-0.5">Composite Flock Stress Score</h2>
            </div>
            <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded cyber-badge-mint text-[9px] uppercase font-bold">
              <span class="w-1.5 h-1.5 rounded-full bg-[#1d3d23]"></span>
              STABLE DRIFT
            </span>
          </div>

          <!-- Gauge & Metric Visual Representation -->
          <div class="my-3 py-2 flex flex-col sm:flex-row items-center gap-4">
            <!-- Circular Progress Ring SVG -->
            <div class="relative w-32 h-32 flex items-center justify-center shrink-0">
              <svg class="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" fill="none" r="50" stroke="#f2dfd5" stroke-width="10"></circle>
                <circle cx="60" cy="60" fill="none" r="50" stroke="#ff8ba7" stroke-dasharray="314.15" stroke-dashoffset="257.6" stroke-linecap="round" stroke-width="10"></circle>
              </svg>
              <div class="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span class="font-mono text-[32px] text-[#33272a] font-bold leading-none">18</span>
                <span class="font-mono text-[10px] text-[#594a4e] uppercase font-bold">/ 100 CFV</span>
              </div>
            </div>

            <!-- Description and Risk Band Legend -->
            <div class="flex flex-col gap-1.5 flex-1 w-full">
              <div class="flex items-center justify-between">
                <span class="font-ds-quilter text-[13px] font-bold text-[#33272a]">Stress Gradient:</span>
                <span class="font-mono text-[12px] font-bold text-[#1d3d23] bg-[#c3f0ca] px-2 py-0.2 rounded border border-[#33272a]">Low-to-Moderate</span>
              </div>
              <p class="font-body-sm text-[12px] text-[#594a4e] leading-relaxed">
                Ambient stressors currently mitigated by automated tunnel ventilation. Elevated humidity in Zone A remains the dominant contributory risk weight.
              </p>
              
              <!-- Segmented Risk Scale Bar -->
              <div class="mt-1 flex flex-col gap-1">
                <div class="flex h-3 w-full cyber-gauge-track overflow-hidden p-0.5">
                  <div class="h-full w-[30%] bg-[#c3f0ca] rounded-l" title="Low: 0-30"></div>
                  <div class="h-full w-[30%] bg-[#ffc6c7]" title="Elevated: 31-60"></div>
                  <div class="h-full w-[20%] bg-[#ff8ba7]" title="High: 61-80"></div>
                  <div class="h-full w-[20%] bg-[#5c2438] rounded-r" title="Severe: 81-100"></div>
                </div>
                <div class="flex justify-between text-[9px] font-mono text-[#594a4e] pt-0.5">
                  <span>0 Nominal</span>
                  <span>30 Low</span>
                  <span>60 Elevated</span>
                  <span>80 High</span>
                  <span>100 Hazard</span>
                </div>
              </div>
            </div>
          </div>

          <div class="pt-2 border-t border-[#33272a]/20 flex items-center justify-between text-[#594a4e] font-mono text-[10px]">
            <div class="flex items-center gap-1">
              <span class="material-symbols-outlined text-[15px] text-[#5c2438]">sensors</span>
              <span>Synthesized from 8 Node Inputs</span>
            </div>
            <span>Refreshed: 10s ago</span>
          </div>
        </div>

        <!-- 4 Heuristic Drivers Grid (7 Cols) -->
        <div class="xl:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          
          <!-- Driver 1: THI Index -->
          <div class="cyber-card p-3.5 flex flex-col justify-between">
            <div class="flex items-start justify-between">
              <div class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-lg bg-[#faeee7] border border-[#33272a] flex items-center justify-center text-[#5c2438]">
                  <span class="material-symbols-outlined text-[18px]">thermostat</span>
                </div>
                <div>
                  <span class="text-[9px] font-mono uppercase tracking-wider text-[#594a4e] font-bold">Microclimate</span>
                  <h3 class="font-ds-quilter text-[13px] text-[#33272a] font-bold">Thermal-Humidity (THI)</h3>
                </div>
              </div>
              <span class="px-2 py-0.2 rounded cyber-badge-mint text-[9px]">
                Nominal
              </span>
            </div>
            <div class="my-2 flex items-baseline justify-between">
              <div class="flex items-baseline gap-1">
                <span class="font-mono text-[24px] text-[#33272a] font-bold">78.6</span>
                <span class="font-mono text-[10px] text-[#594a4e]">THI Index</span>
              </div>
              <span class="font-mono text-[10px] text-[#594a4e]">Ceiling: 82.0</span>
            </div>
            <div class="bg-[#faeee7] p-2 rounded border border-[#33272a]">
              <p class="font-body-sm text-[11px] text-[#594a4e]">
                Broilers in thermal comfort zone; respiration rate projected under 48 bpm.
              </p>
            </div>
          </div>

          <!-- Driver 2: Damp Litter & Coccidiosis -->
          <div class="cyber-card p-3.5 flex flex-col justify-between">
            <div class="flex items-start justify-between">
              <div class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-lg bg-[#ffc6c7] border border-[#33272a] flex items-center justify-center text-[#5c2438]">
                  <span class="material-symbols-outlined text-[18px]">water_drop</span>
                </div>
                <div>
                  <span class="text-[9px] font-mono uppercase tracking-wider text-[#594a4e] font-bold">Enteric Risk</span>
                  <h3 class="font-ds-quilter text-[13px] text-[#33272a] font-bold">Damp Litter &amp; Oocyst</h3>
                </div>
              </div>
              <span class="px-2 py-0.2 rounded cyber-badge-pink text-[9px]">
                Moderate Alert
              </span>
            </div>
            <div class="my-2 flex items-baseline justify-between">
              <div class="flex items-baseline gap-1">
                <span class="font-mono text-[24px] text-[#d93845] font-bold">65.2%</span>
                <span class="font-mono text-[10px] text-[#594a4e]">RH Zone A</span>
              </div>
              <span class="font-mono text-[10px] text-[#d93845] font-bold">+5.2% Over Target</span>
            </div>
            <div class="bg-[#faeee7] p-2 rounded border border-[#33272a]">
              <p class="font-body-sm text-[11px] text-[#594a4e]">
                High static pressure and moisture saturation promote oocyst sporulation conditions.
              </p>
            </div>
          </div>

          <!-- Driver 3: Heat Stress & Panting Factor -->
          <div class="cyber-card p-3.5 flex flex-col justify-between">
            <div class="flex items-start justify-between">
              <div class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-lg bg-[#faeee7] border border-[#33272a] flex items-center justify-center text-[#ff8ba7]">
                  <span class="material-symbols-outlined text-[18px]">thermostat</span>
                </div>
                <div>
                  <span class="text-[9px] font-mono uppercase tracking-wider text-[#594a4e] font-bold">Physiological</span>
                  <h3 class="font-ds-quilter text-[13px] text-[#33272a] font-bold">Heat Stress &amp; Panting</h3>
                </div>
              </div>
              <span class="px-2 py-0.2 rounded cyber-badge-mint text-[9px]">
                Low Risk
              </span>
            </div>
            <div class="my-2 flex items-baseline justify-between">
              <div class="flex items-baseline gap-1">
                <span class="font-mono text-[24px] text-[#33272a] font-bold">30.0°C</span>
                <span class="font-mono text-[10px] text-[#594a4e]">Dry Bulb</span>
              </div>
              <span class="font-mono text-[10px] text-[#594a4e]">Target Day 28: 29.5°C</span>
            </div>
            <div class="bg-[#faeee7] p-2 rounded border border-[#33272a]">
              <p class="font-body-sm text-[11px] text-[#594a4e]">
                Air velocity (2.1 m/s) maintains convective cooling; sensible heat dissipation optimal.
              </p>
            </div>
          </div>

          <!-- Driver 4: Ammonia / Stagnant Air Factor -->
          <div class="cyber-card p-3.5 flex flex-col justify-between">
            <div class="flex items-start justify-between">
              <div class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-lg bg-[#c3f0ca] border border-[#33272a] flex items-center justify-center text-[#33272a]">
                  <span class="material-symbols-outlined text-[18px]">air</span>
                </div>
                <div>
                  <span class="text-[9px] font-mono uppercase tracking-wider text-[#594a4e] font-bold">Aeration</span>
                  <h3 class="font-ds-quilter text-[13px] text-[#33272a] font-bold">Ammonia &amp; Turnover</h3>
                </div>
              </div>
              <span class="px-2 py-0.2 rounded cyber-badge-blush text-[9px]">
                Monitored
              </span>
            </div>
            <div class="my-2 flex items-baseline justify-between">
              <div class="flex items-baseline gap-1">
                <span class="font-mono text-[24px] text-[#33272a] font-bold">12.4</span>
                <span class="font-mono text-[10px] text-[#594a4e]">ppm (Est)</span>
              </div>
              <span class="font-mono text-[10px] text-[#594a4e]">60% Louver Duty</span>
            </div>
            <div class="bg-[#faeee7] p-2 rounded border border-[#33272a]">
              <p class="font-body-sm text-[11px] text-[#594a4e]">
                Simulated air turnover clears NH3 well below the 20.0 ppm respiratory mucosal threshold.
              </p>
            </div>
          </div>

        </div>

      </div>

      <!-- Active Incident Queue Header & Severity Filter Pills -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2">
        <div class="flex items-center gap-2">
          <h2 class="font-aurine text-[22px] text-[#33272a] font-bold">Active Environmental Threshold &amp; Risk Alerts</h2>
          <span class="px-2 py-0.5 rounded cyber-badge-pink text-[10px] font-bold">
            ${pendingCount} Pending
          </span>
        </div>

        <!-- Filter Buttons (Cyber tactile) -->
        <div class="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0" id="alertFilterContainer">
          <button class="alert-filter-btn px-2.5 py-1 rounded cyber-btn-pink font-mono text-[11px] font-bold"
                  onclick="window.filterAlerts('all', this)">
            All (${alerts.length})
          </button>
          <button class="alert-filter-btn px-2.5 py-1 rounded bg-[#faeee7] border border-[#33272a] text-[#594a4e] hover:text-[#33272a] font-mono text-[11px] font-bold"
                  onclick="window.filterAlerts('critical', this)">
            Critical (0)
          </button>
          <button class="alert-filter-btn px-2.5 py-1 rounded bg-[#faeee7] border border-[#33272a] text-[#594a4e] hover:text-[#33272a] font-mono text-[11px] font-bold"
                  onclick="window.filterAlerts('warning', this)">
            Warnings (${alerts.filter(a => a.severity === 'warning').length})
          </button>
          <button class="alert-filter-btn px-2.5 py-1 rounded bg-[#faeee7] border border-[#33272a] text-[#594a4e] hover:text-[#33272a] font-mono text-[11px] font-bold"
                  onclick="window.filterAlerts('info', this)">
            Info (${alerts.filter(a => a.severity === 'info').length})
          </button>
          <button class="alert-filter-btn px-2.5 py-1 rounded bg-[#faeee7] border border-[#33272a] text-[#594a4e] hover:text-[#33272a] font-mono text-[11px] font-bold"
                  onclick="window.filterAlerts('resolved', this)">
            Resolved (12)
          </button>
        </div>
      </div>

      <!-- Alerts Incident Items List -->
      <div class="flex flex-col gap-3" id="alertsListContainer">
        ${alerts.map(a => `
          <div class="alert-item-card cyber-card p-4 flex flex-col lg:flex-row items-start justify-between gap-4"
               data-severity="${a.severity}"
               data-acknowledged="${a.acknowledged}">
            
            <div class="flex flex-col gap-2 flex-1">
              <div class="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
                <span class="px-2 py-0.2 rounded ${
                  a.severity === 'critical' ? 'cyber-badge-berry' :
                  a.severity === 'warning' ? 'cyber-badge-pink' :
                  'cyber-badge-mint'
                }">
                  ${a.level}
                </span>
                <span class="px-2 py-0.2 rounded bg-[#faeee7] border border-[#33272a] text-[#33272a] font-bold">${a.id}</span>
                <span class="text-[#594a4e]">${a.time}</span>
                <span class="px-2 py-0.2 rounded bg-[#f2dfd5] border border-[#33272a] text-[#5c2438]">${a.trigger}</span>
              </div>

              <h3 class="font-aurine text-[18px] text-[#33272a] font-bold mt-0.5">${a.title}</h3>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-2 bg-[#faeee7] p-3 rounded-lg border border-[#33272a] text-body-sm">
                <div class="flex flex-col gap-0.5">
                  <span class="font-mono text-[10px] font-bold uppercase text-[#5c2438]">Pathological Impact</span>
                  <p class="text-[#594a4e] text-[12px] leading-relaxed">${a.impact}</p>
                </div>
                <div class="flex flex-col gap-0.5">
                  <span class="font-mono text-[10px] font-bold uppercase text-[#33272a]">Veterinary Heuristic Protocol</span>
                  <p class="text-[#594a4e] text-[12px] leading-relaxed">${a.recommendation}</p>
                </div>
              </div>

              <div class="flex flex-wrap items-center gap-3 pt-1 text-[#594a4e] font-mono text-[10px]">
                <span>Recorded: <strong class="text-[#33272a] font-bold">${a.recordedValue}</strong></span>
                <span>•</span>
                <span>Indicator: <strong class="text-[#33272a] font-bold">${a.pressure}</strong></span>
                <span>•</span>
                <span>Risk Index: <strong class="text-[#d93845] font-bold">${a.riskIndex}</strong></span>
              </div>
            </div>

            <!-- Action Controls (Cyber buttons) -->
            <div class="flex flex-col gap-2 shrink-0 self-stretch sm:self-auto sm:min-w-[170px]">
              ${a.acknowledged ? `
                <div class="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#c3f0ca] border border-[#33272a] text-[#1d3d23] font-mono text-[11px] font-bold justify-center">
                  <span class="material-symbols-outlined text-[17px]">check_circle</span>
                  <span>Acknowledged</span>
                </div>
              ` : `
                <button class="flex items-center justify-center gap-1.5 px-3 py-2 cyber-btn-pink text-[12px]"
                        onclick="window.handleAcknowledgeAlert(this, '${a.id}')">
                  <span class="material-symbols-outlined text-[17px]">verified</span>
                  <span>Acknowledge Alert</span>
                </button>
              `}

              <button class="flex items-center justify-center gap-1.5 px-3 py-2 cyber-btn-white text-[12px]"
                      onclick="window.appNavigate('live-monitoring')">
                <span class="material-symbols-outlined text-[17px]">query_stats</span>
                <span>View Telemetry Trace</span>
              </button>

              <button class="flex items-center justify-center gap-1.5 px-3 py-2 cyber-btn-white text-[12px]"
                      onclick="showToast('Inspection Logged', 'Field observation registered for ${a.id}.', 'info')">
                <span class="material-symbols-outlined text-[17px]">fact_check</span>
                <span>Log Field Inspection</span>
              </button>
            </div>

          </div>
        `).join('')}
      </div>

      <!-- Clinical & Agronomic Correlation Model (Matrix Table) -->
      <div class="cyber-card p-6 sm:p-7 flex flex-col gap-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b-2 border-[#33272a]">
          <div>
            <div class="flex items-center gap-2">
              <span class="font-mono text-[10px] uppercase tracking-wider text-[#5c2438] font-bold">Clinical &amp; Agronomic Correlation Model</span>
              <span class="px-2 py-0.2 rounded cyber-badge-blush text-[9px]">Reviewer View</span>
            </div>
            <h3 class="font-aurine text-[20px] text-[#33272a] font-bold mt-0.5">Microclimate-to-Pathology Vulnerability Matrix</h3>
          </div>
          <span class="px-2.5 py-1 rounded bg-[#faeee7] border border-[#33272a] font-mono text-[10px] text-[#594a4e] font-bold">
            Model: Rule-Based Veterinary Heuristics (ICAR/FAO Poultry Standards)
          </span>
        </div>

        <div class="overflow-x-auto border-2 border-[#33272a] rounded-lg shadow-[2px_2px_0px_#33272a]">
          <table class="w-full text-left font-mono text-[11px]">
            <thead class="bg-[#faeee7] text-[#33272a] uppercase tracking-wider border-b-2 border-[#33272a]">
              <tr>
                <th class="py-2 px-3 font-bold">Stress / Pathology Risk Category</th>
                <th class="py-2 px-3 font-bold">Primary Environmental Correlate</th>
                <th class="py-2 px-3 font-bold">Shed 04 Sensor Reading</th>
                <th class="py-2 px-3 font-bold">Current Risk Level</th>
                <th class="py-2 px-3 font-bold">Model Confidence</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#33272a]/20 bg-[#fffffe]">
              ${VULNERABILITY_MATRIX.map(row => `
                <tr class="hover:bg-[#f2dfd5] transition-colors">
                  <td class="py-2.5 px-3 font-bold text-[#33272a] flex items-center gap-2">
                    <span class="w-2 h-2 rounded-full ${row.barColor}"></span>
                    <span>${row.riskCategory}</span>
                  </td>
                  <td class="py-2.5 px-3 font-sans text-[#594a4e]">${row.correlate}</td>
                  <td class="py-2.5 px-3 font-bold text-[#33272a]">${row.shedReading}</td>
                  <td class="py-2.5 px-3">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold border border-[#33272a] ${row.riskClass}">
                      ${row.riskLevel}
                    </span>
                  </td>
                  <td class="py-2.5 px-3">
                    <div class="flex items-center gap-2">
                      <div class="w-20 cyber-gauge-track h-2 overflow-hidden">
                        <div class="cyber-gauge-fill-pink h-full" style="width: ${row.barWidth};"></div>
                      </div>
                      <span class="font-bold text-[#33272a]">${row.confidence}</span>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div class="p-3 rounded-lg bg-[#faeee7] border border-[#33272a] flex items-start gap-2.5 text-[#33272a]">
          <span class="material-symbols-outlined text-[18px] text-[#5c2438] shrink-0 mt-0.5">science</span>
          <p class="font-body-sm text-[12px] text-[#594a4e] leading-relaxed">
            <strong>Academic Evaluation Note:</strong> Experimental multi-variate risk regression model trained on synthetic microclimate datasets adhering to ICAR/FAO poultry welfare norms. Future clinical phase involves hardware integration of bio-acoustic vocalization sensors (MEMS array on Node 5) to correlate distress cough spikes with ammonia micro-pockets.
          </p>
        </div>
      </div>

      <!-- Threshold Calibration & Reviewer Testing Deck Split Bento -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-4">
        
        <!-- Threshold Calibration -->
        <div class="cyber-card p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div class="flex flex-col gap-1 pb-2 border-b-2 border-[#33272a]">
            <div class="flex items-center justify-between">
              <span class="font-mono text-[10px] uppercase tracking-wider text-[#5c2438] font-bold">Threshold Calibration</span>
              <span class="px-2 py-0.2 rounded cyber-badge-mint text-[9px]">SIM CONTROLS</span>
            </div>
            <h3 class="font-aurine text-[18px] text-[#33272a] font-bold">Alert Engine Sensitivity Profile</h3>
            <p class="font-body-sm text-[12px] text-[#594a4e]">Configure how aggressively heuristic anomalies trigger technician triage notifications versus passive sensor logging.</p>
          </div>

          <div class="flex flex-col gap-2 py-1">
            <div class="flex justify-between items-center font-mono text-[11px] font-bold text-[#33272a]">
              <span>Sensitivity Mode:</span>
              <span class="text-[#5c2438]" id="sensitivityLabel">Balanced (University Demo Mode)</span>
            </div>
            <input type="range" min="1" max="3" value="2" class="w-full accent-[#ff8ba7] cursor-pointer"
                   oninput="window.updateSensitivity(this.value)">
            <div class="flex justify-between text-[10px] font-mono text-[#594a4e]">
              <span>Relaxed</span>
              <span>Balanced Demo</span>
              <span>Strict</span>
            </div>
          </div>

          <div class="flex flex-col gap-2 pt-2 border-t border-[#33272a]/20">
            <label class="flex items-center justify-between p-2 rounded-lg bg-[#faeee7] border border-[#33272a] cursor-pointer">
              <div class="flex items-center gap-2">
                <span class="material-symbols-outlined text-[18px] text-[#5c2438]">sms</span>
                <span class="font-ds-quilter text-[12px] text-[#33272a] font-bold">GSM / SMS Alert Dispatch (SIM800L)</span>
              </div>
              <input type="checkbox" checked class="accent-[#ff8ba7] w-4 h-4 cursor-pointer">
            </label>

            <label class="flex items-center justify-between p-2 rounded-lg bg-[#faeee7] border border-[#33272a] cursor-pointer">
              <div class="flex items-center gap-2">
                <span class="material-symbols-outlined text-[18px] text-[#5c2438]">volume_up</span>
                <span class="font-ds-quilter text-[12px] text-[#33272a] font-bold">ESP32 Onboard Hardware Piezo Siren</span>
              </div>
              <input type="checkbox" checked class="accent-[#ff8ba7] w-4 h-4 cursor-pointer">
            </label>
          </div>

          <div class="flex items-center justify-between text-[#594a4e] font-mono text-[10px] pt-1">
            <span>Non-volatile ESP32 Flash Sync: <b>Verified</b></span>
            <span class="font-bold text-[#1d3d23]">NVS: OK</span>
          </div>
        </div>

        <!-- Reviewer Testing Deck -->
        <div class="cyber-card p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div class="flex flex-col gap-1 pb-2 border-b-2 border-[#33272a]">
            <div class="flex items-center justify-between">
              <span class="font-mono text-[10px] uppercase tracking-wider text-[#5c2438] font-bold">Reviewer Testing Deck</span>
              <span class="px-2 py-0.2 rounded cyber-badge-pink text-[9px]">LIVE EMULATION</span>
            </div>
            <h3 class="font-aurine text-[18px] text-[#33272a] font-bold">Simulate Hardware Triggers &amp; Spikes</h3>
            <p class="font-body-sm text-[12px] text-[#594a4e]">Trigger live alert events to evaluate the triage pipeline and confirm FreeRTOS task prioritization.</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            <!-- Test 1: Piezo Siren -->
            <button class="p-2.5 rounded-lg bg-[#faeee7] hover:bg-[#ffc6c7] border-2 border-[#33272a] transition-all flex flex-col text-left gap-1 shadow-[2px_2px_0px_#33272a]"
                    onclick="window.testBuzzerTrigger()">
              <div class="flex items-center justify-between">
                <span class="material-symbols-outlined text-[18px] text-[#33272a]">campaign</span>
                <span class="px-1.5 py-0.2 rounded bg-[#fffffe] border border-[#33272a] text-[#33272a] font-mono text-[9px]">GPIO 19</span>
              </div>
              <span class="font-ds-quilter text-[12px] font-bold text-[#33272a] mt-0.5">Test Piezo Siren &amp; LED</span>
              <span class="font-body-sm text-[11px] text-[#594a4e]">Simulated PWM 2.4kHz tone</span>
            </button>

            <!-- Test 2: Heat Stress Event -->
            <button class="p-2.5 rounded-lg bg-[#faeee7] hover:bg-[#ffc6c7] border-2 border-[#33272a] transition-all flex flex-col text-left gap-1 shadow-[2px_2px_0px_#33272a]"
                    onclick="window.triggerSimulateSpike()">
              <div class="flex items-center justify-between">
                <span class="material-symbols-outlined text-[18px] text-[#d93845]">local_fire_department</span>
                <span class="px-1.5 py-0.2 rounded bg-[#ff8ba7] border border-[#33272a] text-[#33272a] font-mono text-[9px] font-bold">+4.5°C</span>
              </div>
              <span class="font-ds-quilter text-[12px] font-bold text-[#33272a] mt-0.5">Simulate Heat Stress</span>
              <span class="font-body-sm text-[11px] text-[#594a4e]">Forces THI > 82.0 critical</span>
            </button>

            <!-- Test 3: Wet Litter Critical -->
            <button class="p-2.5 rounded-lg bg-[#faeee7] hover:bg-[#ffc6c7] border-2 border-[#33272a] transition-all flex flex-col text-left gap-1 shadow-[2px_2px_0px_#33272a]"
                    onclick="window.testWetLitterEvent()">
              <div class="flex items-center justify-between">
                <span class="material-symbols-outlined text-[18px] text-[#5c2438]">water_drop</span>
                <span class="px-1.5 py-0.2 rounded bg-[#ffc6c7] border border-[#33272a] text-[#5c2438] font-mono text-[9px] font-bold">RH > 75%</span>
              </div>
              <span class="font-ds-quilter text-[12px] font-bold text-[#33272a] mt-0.5">Wet Litter Critical</span>
              <span class="font-body-sm text-[11px] text-[#594a4e]">High Coccidiosis hazard</span>
            </button>

            <!-- Test 4: Reset Telemetry -->
            <button class="p-2.5 rounded-lg bg-[#faeee7] hover:bg-[#c3f0ca] border-2 border-[#33272a] transition-all flex flex-col text-left gap-1 shadow-[2px_2px_0px_#33272a]"
                    onclick="window.resetTelemetryBaseline()">
              <div class="flex items-center justify-between">
                <span class="material-symbols-outlined text-[18px] text-[#1d3d23]">restart_alt</span>
                <span class="px-1.5 py-0.2 rounded bg-[#c3f0ca] border border-[#33272a] text-[#1d3d23] font-mono text-[9px] font-bold">RESET</span>
              </div>
              <span class="font-ds-quilter text-[12px] font-bold text-[#33272a] mt-0.5">Reset Baseline</span>
              <span class="font-body-sm text-[11px] text-[#594a4e]">Restores nominal curves</span>
            </button>
          </div>

          <div class="flex items-center justify-between text-[#594a4e] font-mono text-[10px] pt-1 border-t border-[#33272a]/20">
            <span>Session: Shed 04 Broiler #12</span>
            <span class="font-bold text-[#33272a]">LATENCY: 14ms</span>
          </div>
        </div>

      </div>

    </div>
  `;
}

window.handleAcknowledgeAlert = function(btn, alertId) {
  btn.disabled = true;
  btn.innerHTML = `<span class="material-symbols-outlined text-[16px] animate-spin">sync</span><span>Acknowledging...</span>`;
  setTimeout(() => {
    alertService.acknowledgeAlert(alertId);
    showToast('Flock Triage Acknowledged', `Alert ${alertId} recorded to FreeRTOS audit trail (Flash Sector 0x1E).`, 'success');
  }, 600);
};

window.exportAlertsCSV = function() {
  alertService.exportAuditCSV();
  showToast('Log Export Completed', 'Clinical audit log downloaded successfully.', 'success');
};

window.filterAlerts = function(category, btn) {
  const container = document.getElementById('alertFilterContainer');
  if (container) {
    container.querySelectorAll('.alert-filter-btn').forEach(b => {
      b.className = 'alert-filter-btn px-2.5 py-1 rounded bg-[#faeee7] border border-[#33272a] text-[#594a4e] hover:text-[#33272a] font-mono text-[11px] font-bold';
    });
  }
  btn.className = 'alert-filter-btn px-2.5 py-1 rounded cyber-btn-pink font-mono text-[11px] font-bold';

  const cards = document.querySelectorAll('.alert-item-card');
  cards.forEach(card => {
    const sev = card.getAttribute('data-severity');
    const ack = card.getAttribute('data-acknowledged') === 'true';
    if (category === 'all') {
      card.style.display = 'flex';
    } else if (category === 'resolved') {
      card.style.display = ack ? 'flex' : 'none';
    } else if (sev === category) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
};

window.updateSensitivity = function(val) {
  const label = document.getElementById('sensitivityLabel');
  if (label) {
    const text = val === '1' ? 'Relaxed (High Tolerance)' : val === '2' ? 'Balanced (University Demo Mode)' : 'Strict (Immediate Siren)';
    label.innerText = text;
    showToast('Sensitivity Profile Changed', `Alert triage sensitivity updated to ${text}.`, 'info');
  }
};

window.testBuzzerTrigger = function() {
  showToast('ESP32 GPIO 19 Triggered', 'Simulated Piezo Bio-Alarm active (PWM 2.4kHz, Duty 45%). LED D19 toggled HIGH.', 'warning');
};

window.testWetLitterEvent = function() {
  import('../services/sensorService.js').then(({ sensorService }) => {
    sensorService.injectSpike(0.5, 9.8); // High humidity spike
    showToast('Wet Litter Critical Triggered', 'Humidity elevated to 75%+. Damp litter sporulation hazard logged.', 'warning');
  });
};

window.resetTelemetryBaseline = function() {
  import('../services/sensorService.js').then(({ sensorService }) => {
    sensorService.setFaultState('normal');
    showToast('Baseline Restored', 'All telemetry variables reset to default Day 28 broiler envelope.', 'success');
  });
};
