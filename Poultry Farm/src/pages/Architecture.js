// AvianPulse IoT - System Architecture & Engineering Specifications Page
// End-to-end 5-Tier Pipeline, FreeRTOS Lifecycle, BOM Table, and THI Mathematical Formula

import { showToast } from '../components/Toast.js';
import { BOM_DATA } from '../data/demoData.js';

export function renderArchitecture(state) {
  return `
    <div class="flex flex-col gap-8 w-full max-w-[1600px] mx-auto">
      
      <!-- Top Spec Bar & Academic Review Context (Cyber Glass Card) -->
      <div class="cyber-card-glass cyber-corners p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div class="flex flex-col gap-2">
          <div class="flex items-center gap-2 text-[#594a4e] font-ds-quilter text-xs uppercase tracking-wider flex-wrap font-bold">
            <span class="text-[#ff8ba7]">B.Tech Engineering Clinics</span>
            <span>•</span>
            <span>Capstone Technical Review 2024-25</span>
            <span>•</span>
            <span class="cyber-badge-mint px-2.5 py-0.5 text-xs font-mono font-bold">DOC-ID: AP-SYS-ARCH-V2.1</span>
          </div>
          <h1 class="font-aurine text-3xl sm:text-4xl text-[#33272a] font-bold tracking-tight">System Architecture &amp; Engineering Specifications</h1>
          <p class="font-body-md text-sm text-[#594a4e] max-w-4xl leading-relaxed">
            End-to-end technical documentation covering physical edge sensors, FreeRTOS dual-core microcontroller firmware, industrial data transport pipelines, and non-diagnostic biosecurity microclimate telemetry heuristics.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3 self-start md:self-auto shrink-0">
          <button class="cyber-btn-white px-4 py-2 text-xs font-semibold flex items-center gap-1.5"
                  onclick="window.printClinicReport()"
                  type="button">
            <span class="material-symbols-outlined text-[17px]">picture_as_pdf</span>
            <span>Architecture PDF</span>
          </button>
          <button class="cyber-btn-mint px-4 py-2 text-xs font-semibold flex items-center gap-1.5"
                  onclick="showToast('Firmware Repo', 'Repository: github.com/avianpulse/esp32-freertos-clinics', 'info')"
                  type="button">
            <span class="material-symbols-outlined text-[17px]">terminal</span>
            <span>GitHub Firmware Repo</span>
          </button>
          <button class="cyber-btn-pink px-5 py-2 text-xs font-bold flex items-center gap-1.5"
                  onclick="window.openEsp32WiringGuide()"
                  type="button">
            <span class="material-symbols-outlined text-[17px]">description</span>
            <span>Hardware Wiring Specs</span>
          </button>
        </div>
      </div>

      <!-- Project Scope & Clinics Research Ethics / Disclaimer Split Bento -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        <!-- Project Scope Card (7 cols) -->
        <div class="lg:col-span-7 cyber-card p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div class="flex flex-col gap-3">
            <div class="flex items-center justify-between">
              <span class="cyber-badge-mint px-3 py-1 text-xs font-bold flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full bg-[#1d3d23]"></span>
                Clinics Prototype Demonstration
              </span>
              <span class="font-mono text-xs text-[#594a4e] font-bold">FLOCK CYCLE: DAY 28</span>
            </div>
            <h2 class="font-aurine text-2xl sm:text-3xl text-[#33272a] font-bold leading-snug">Smart Poultry Farm Monitoring with AI Disease Alerts</h2>
            <p class="font-body-md text-sm text-[#594a4e] leading-relaxed">
              Engineered to automate microclimate acquisition inside intensive commercial broiler sheds. The system tackles acute poultry vulnerabilities including thermal exhaustion, elevated ammonia stratification, wet litter syndrome, and water deficit emergencies by coupling dual-core FreeRTOS edge telemetry with high-frequency telemetry analytics.
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#33272a]/20 bg-[#faeee7] rounded-xl p-4 border-1.5 border-[#33272a]">
            <div class="flex flex-col">
              <span class="font-ds-quilter text-[10px] text-[#594a4e] uppercase font-bold tracking-wider">Course Context</span>
              <span class="font-aurine text-base text-[#33272a] font-bold mt-0.5">Engineering Clinics III</span>
            </div>
            <div class="flex flex-col">
              <span class="font-ds-quilter text-[10px] text-[#594a4e] uppercase font-bold tracking-wider">Supervising Track</span>
              <span class="font-aurine text-base text-[#33272a] font-bold mt-0.5">IoT &amp; Embedded AgTech</span>
            </div>
            <div class="flex flex-col">
              <span class="font-ds-quilter text-[10px] text-[#594a4e] uppercase font-bold tracking-wider">Target Shed Scale</span>
              <span class="font-aurine text-base text-[#33272a] font-bold mt-0.5">12,000 Bird Cohort</span>
            </div>
          </div>
        </div>

        <!-- Formal Disclaimer & Research Protocol (5 cols) -->
        <div class="lg:col-span-5 cyber-card p-6 sm:p-7 flex flex-col justify-between gap-5 bg-[#ffc6c7]/30">
          <div class="flex flex-col gap-3">
            <div class="flex items-center gap-1.5 text-[#5c2438] font-ds-quilter text-xs font-bold uppercase tracking-wider">
              <span class="material-symbols-outlined text-[18px]">verified_user</span>
              <span>Formal Academic &amp; Veterinary Ethics Protocol</span>
            </div>
            <h3 class="font-aurine text-xl sm:text-2xl text-[#33272a] font-bold">Non-Diagnostic Environmental Indicator System</h3>
            <p class="font-body-sm text-xs text-[#594a4e] leading-relaxed">
              The AvianPulse platform is explicitly an environmental and biometric risk surveillance system. Calculations generated by the Temperature-Humidity Index (THI), wet litter proxy algorithms, and bio-acoustic anomaly detection are environmental vulnerability scorecards. They do not constitute certified biological or pathology diagnoses, which require blood serology and laboratory necropsy by a licensed avian veterinarian.
            </p>
          </div>

          <div class="p-3.5 bg-[#fffffe] border-1.5 border-[#33272a] rounded-xl flex items-center justify-between text-[#594a4e] shadow-[2px_2px_0px_#33272a]">
            <div class="flex items-center gap-2 text-xs font-ds-quilter font-bold">
              <span class="material-symbols-outlined text-[18px] text-[#ff8ba7]">gavel</span>
              <span>Ethics Review: #EC-AGR-2024-88</span>
            </div>
            <span class="cyber-badge-mint px-2.5 py-0.5 text-xs font-bold">Compliant</span>
          </div>
        </div>

      </div>

      <!-- 5-Tier End-to-End System Block Architecture -->
      <div class="flex flex-col gap-5">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div class="flex items-center gap-2.5">
            <span class="w-3.5 h-3.5 rounded-full bg-[#ff8ba7] border border-[#33272a]"></span>
            <h2 class="font-aurine text-2xl sm:text-3xl text-[#33272a] font-bold">5-Tier End-to-End System Block Architecture</h2>
          </div>
          <span class="cyber-badge-pink px-3 py-1 text-xs font-bold">Bidirectional Signal &amp; Control Bus</span>
        </div>

        <!-- Horizontal Pipeline Grid (5 Cards) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          
          <!-- Tier 1: Physical Sensing Layer -->
          <div class="cyber-card p-5 flex flex-col justify-between gap-4">
            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between">
                <span class="cyber-badge-mint px-2 py-0.5 text-[10px] font-mono font-bold uppercase">Tier 01</span>
                <span class="material-symbols-outlined text-[#33272a] text-[20px]">sensors</span>
              </div>
              <h3 class="font-ds-quilter text-base text-[#33272a] font-bold">Physical Sensing Layer</h3>
              <p class="font-body-sm text-xs text-[#594a4e] leading-relaxed">
                In-shed telemetry transducers capturing thermal, hygro, and tank headspace dynamics.
              </p>
              <div class="flex flex-col gap-2 pt-1 font-mono text-[11px]">
                <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a]/20 flex items-center justify-between">
                  <span class="font-bold text-[#33272a]">DHT22 / AM2302</span>
                  <span class="text-[#594a4e]">Temp &amp; RH</span>
                </div>
                <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a]/20 flex items-center justify-between">
                  <span class="font-bold text-[#33272a]">HC-SR04 Tank</span>
                  <span class="text-[#594a4e]">Water Level</span>
                </div>
                <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a]/20 flex items-center justify-between">
                  <span class="font-bold text-[#33272a]">HC-SR04 Silo</span>
                  <span class="text-[#594a4e]">Feed Volume</span>
                </div>
                <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a]/20 flex items-center justify-between">
                  <span class="font-bold text-[#33272a]">Audible Siren/LED</span>
                  <span class="text-[#594a4e]">Local Buzzer</span>
                </div>
              </div>
            </div>
            <div class="pt-2 border-t border-[#33272a]/20 flex items-center justify-between text-xs font-mono">
              <span class="text-[#594a4e]">Interface:</span>
              <span class="font-bold text-[#33272a]">GPIO &amp; 1-Wire</span>
            </div>
          </div>

          <!-- Tier 2: Edge Preprocessing -->
          <div class="cyber-card p-5 flex flex-col justify-between gap-4">
            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between">
                <span class="cyber-badge-pink px-2 py-0.5 text-[10px] font-mono font-bold uppercase">Tier 02</span>
                <span class="material-symbols-outlined text-[#33272a] text-[20px]">developer_board</span>
              </div>
              <h3 class="font-ds-quilter text-base text-[#33272a] font-bold">Edge Preprocessing</h3>
              <p class="font-body-sm text-xs text-[#594a4e] leading-relaxed">
                ESP32 dual Xtensa LX6 cores running asynchronous FreeRTOS firmware.
              </p>
              <div class="flex flex-col gap-2 pt-1 font-mono text-[11px]">
                <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a]/20 flex items-center justify-between">
                  <span class="font-bold text-[#33272a]">Core 0 Task</span>
                  <span class="text-[#594a4e]">Wi-Fi &amp; WDT</span>
                </div>
                <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a]/20 flex items-center justify-between">
                  <span class="font-bold text-[#33272a]">Core 1 Task</span>
                  <span class="text-[#594a4e]">Sensor Sample</span>
                </div>
                <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a]/20 flex items-center justify-between">
                  <span class="font-bold text-[#33272a]">Data Hygiene</span>
                  <span class="text-[#594a4e]">CRC-8 Check</span>
                </div>
                <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a]/20 flex items-center justify-between">
                  <span class="font-bold text-[#33272a]">Safety WDT</span>
                  <span class="text-[#594a4e]">8000ms Watchdog</span>
                </div>
              </div>
            </div>
            <div class="pt-2 border-t border-[#33272a]/20 flex items-center justify-between text-xs font-mono">
              <span class="text-[#594a4e]">Execution:</span>
              <span class="font-bold text-[#33272a]">FreeRTOS v10.4</span>
            </div>
          </div>

          <!-- Tier 3: Transport Bridge -->
          <div class="cyber-card p-5 flex flex-col justify-between gap-4">
            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between">
                <span class="cyber-badge-mint px-2 py-0.5 text-[10px] font-mono font-bold uppercase">Tier 03</span>
                <span class="material-symbols-outlined text-[#33272a] text-[20px]">router</span>
              </div>
              <h3 class="font-ds-quilter text-base text-[#33272a] font-bold">Transport Bridge</h3>
              <p class="font-body-sm text-xs text-[#594a4e] leading-relaxed">
                Low-latency telemetry payload serialization with dual link fallback logic.
              </p>
              <div class="flex flex-col gap-2 pt-1 font-mono text-[11px]">
                <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a]/20 flex items-center justify-between">
                  <span class="font-bold text-[#33272a]">802.11 b/g/n</span>
                  <span class="text-[#594a4e]">2.4 GHz Band</span>
                </div>
                <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a]/20 flex items-center justify-between">
                  <span class="font-bold text-[#33272a]">Payload Format</span>
                  <span class="text-[#594a4e]">Compact JSON</span>
                </div>
                <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a]/20 flex items-center justify-between">
                  <span class="font-bold text-[#33272a]">Transmission</span>
                  <span class="text-[#594a4e]">REST / WebSock</span>
                </div>
                <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a]/20 flex items-center justify-between">
                  <span class="font-bold text-[#33272a]">Local Fallback</span>
                  <span class="text-[#594a4e]">UART Ringbuf</span>
                </div>
              </div>
            </div>
            <div class="pt-2 border-t border-[#33272a]/20 flex items-center justify-between text-xs font-mono">
              <span class="text-[#594a4e]">Throughput:</span>
              <span class="font-bold text-[#33272a]">1 pkt / 2.5s</span>
            </div>
          </div>

          <!-- Tier 4: Broker & Persistence -->
          <div class="cyber-card p-5 flex flex-col justify-between gap-4">
            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between">
                <span class="cyber-badge-pink px-2 py-0.5 text-[10px] font-mono font-bold uppercase">Tier 04</span>
                <span class="material-symbols-outlined text-[#33272a] text-[20px]">database</span>
              </div>
              <h3 class="font-ds-quilter text-base text-[#33272a] font-bold">Broker &amp; Persistence</h3>
              <p class="font-body-sm text-xs text-[#594a4e] leading-relaxed">
                Ingestion queue broker, hot time-series logging, and Redis state caches.
              </p>
              <div class="flex flex-col gap-2 pt-1 font-mono text-[11px]">
                <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a]/20 flex items-center justify-between">
                  <span class="font-bold text-[#33272a]">Node Express</span>
                  <span class="text-[#594a4e]">API Sink</span>
                </div>
                <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a]/20 flex items-center justify-between">
                  <span class="font-bold text-[#33272a]">InfluxDB Store</span>
                  <span class="text-[#594a4e]">30d Retention</span>
                </div>
                <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a]/20 flex items-center justify-between">
                  <span class="font-bold text-[#33272a]">Redis Fast</span>
                  <span class="text-[#594a4e]">10s Heartbeat</span>
                </div>
                <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a]/20 flex items-center justify-between">
                  <span class="font-bold text-[#33272a]">Mock Stream</span>
                  <span class="text-[#594a4e]">Brownian Drift</span>
                </div>
              </div>
            </div>
            <div class="pt-2 border-t border-[#33272a]/20 flex items-center justify-between text-xs font-mono">
              <span class="text-[#594a4e]">Latency SLA:</span>
              <span class="font-bold text-[#33272a]">&lt; 120ms</span>
            </div>
          </div>

          <!-- Tier 5: Presentation & AI -->
          <div class="cyber-card p-5 flex flex-col justify-between gap-4">
            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between">
                <span class="cyber-badge-mint px-2 py-0.5 text-[10px] font-mono font-bold uppercase">Tier 05</span>
                <span class="material-symbols-outlined text-[#33272a] text-[20px]">monitoring</span>
              </div>
              <h3 class="font-ds-quilter text-base text-[#33272a] font-bold">Presentation &amp; AI</h3>
              <p class="font-body-sm text-xs text-[#594a4e] leading-relaxed">
                AvianPulse dashboard and non-diagnostic biosecurity risk classification.
              </p>
              <div class="flex flex-col gap-2 pt-1 font-mono text-[11px]">
                <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a]/20 flex items-center justify-between">
                  <span class="font-bold text-[#33272a]">Cyber UI</span>
                  <span class="text-[#594a4e]">Operator View</span>
                </div>
                <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a]/20 flex items-center justify-between">
                  <span class="font-bold text-[#33272a]">THI Model</span>
                  <span class="text-[#594a4e]">NOAA AgCalc</span>
                </div>
                <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a]/20 flex items-center justify-between">
                  <span class="font-bold text-[#33272a]">Acoustic Cough</span>
                  <span class="text-[#594a4e]">Spectral Alert</span>
                </div>
                <div class="p-2 rounded-lg bg-[#faeee7] border border-[#33272a]/20 flex items-center justify-between">
                  <span class="font-bold text-[#33272a]">Triage Engine</span>
                  <span class="text-[#594a4e]">Severity Matrix</span>
                </div>
              </div>
            </div>
            <div class="pt-2 border-t border-[#33272a]/20 flex items-center justify-between text-xs font-mono">
              <span class="text-[#594a4e]">Model Version:</span>
              <span class="font-bold text-[#33272a]">AP-THI v0.8.2</span>
            </div>
          </div>

        </div>
      </div>

      <!-- Microcontroller Logic & FreeRTOS Dual-Task Separation -->
      <div class="cyber-card p-6 sm:p-7 flex flex-col gap-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#33272a]/15">
          <div>
            <span class="font-ds-quilter text-xs uppercase font-bold tracking-wider text-[#594a4e]">MICROCONTROLLER LOGIC • DUAL-CORE TASK SEPARATION</span>
            <h3 class="font-aurine text-2xl text-[#33272a] font-bold mt-1">Firmware Execution Lifecycle &amp; Fault Handling</h3>
          </div>
          <span class="cyber-badge-mint px-3 py-1 text-xs font-mono font-bold self-start sm:self-auto">
            FreeRTOS Tick Rate: 1000Hz (Config_TICK_RATE_HZ)
          </span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          
          <div class="p-4 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] flex flex-col justify-between gap-3 shadow-[2px_2px_0px_#33272a]">
            <div class="flex items-center justify-between">
              <span class="w-7 h-7 rounded-full bg-[#33272a] text-[#fffffe] font-bold text-xs flex items-center justify-center font-mono">1</span>
              <span class="material-symbols-outlined text-[18px] text-[#33272a]">power_settings_new</span>
            </div>
            <span class="font-ds-quilter text-xs font-bold text-[#33272a] leading-tight">Cold Boot &amp; WDT</span>
            <span class="text-[11px] text-[#594a4e] leading-snug">Initialize Hardware Watchdog (8s timeout) and core registers on Core 0.</span>
          </div>

          <div class="p-4 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] flex flex-col justify-between gap-3 shadow-[2px_2px_0px_#33272a]">
            <div class="flex items-center justify-between">
              <span class="w-7 h-7 rounded-full bg-[#ff8ba7] text-[#33272a] border border-[#33272a] font-bold text-xs flex items-center justify-center font-mono">2</span>
              <span class="material-symbols-outlined text-[18px] text-[#5c2438]">wifi</span>
            </div>
            <span class="font-ds-quilter text-xs font-bold text-[#33272a] leading-tight">Network Hook</span>
            <span class="text-[11px] text-[#594a4e] leading-snug">Wi-Fi STA connection with 15s timeout. Automatic fallback to emergency SoftAP.</span>
          </div>

          <div class="p-4 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] flex flex-col justify-between gap-3 shadow-[2px_2px_0px_#33272a]">
            <div class="flex items-center justify-between">
              <span class="w-7 h-7 rounded-full bg-[#33272a] text-[#fffffe] font-bold text-xs flex items-center justify-center font-mono">3</span>
              <span class="material-symbols-outlined text-[18px] text-[#33272a]">schedule</span>
            </div>
            <span class="font-ds-quilter text-xs font-bold text-[#33272a] leading-tight">Dual-Core Poll</span>
            <span class="text-[11px] text-[#594a4e] leading-snug">FreeRTOS Timer wakes Core 1 every 5000ms. Bitbangs DHT22 &amp; triggers ultrasonic.</span>
          </div>

          <div class="p-4 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] flex flex-col justify-between gap-3 shadow-[2px_2px_0px_#33272a]">
            <div class="flex items-center justify-between">
              <span class="w-7 h-7 rounded-full bg-[#c3f0ca] text-[#1d3d23] border border-[#33272a] font-bold text-xs flex items-center justify-center font-mono">4</span>
              <span class="material-symbols-outlined text-[18px] text-[#1d3d23]">filter_alt</span>
            </div>
            <span class="font-ds-quilter text-xs font-bold text-[#33272a] leading-tight">Signal Filter</span>
            <span class="text-[11px] text-[#594a4e] leading-snug">Compute CRC-8 checksum. Discard DHT22 parity drops and outlier acoustic bounce.</span>
          </div>

          <div class="p-4 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] flex flex-col justify-between gap-3 shadow-[2px_2px_0px_#33272a]">
            <div class="flex items-center justify-between">
              <span class="w-7 h-7 rounded-full bg-[#33272a] text-[#fffffe] font-bold text-xs flex items-center justify-center font-mono">5</span>
              <span class="material-symbols-outlined text-[18px] text-[#ff8ba7]">toggle_on</span>
            </div>
            <span class="font-ds-quilter text-xs font-bold text-[#33272a] leading-tight">Local Actuation</span>
            <span class="text-[11px] text-[#594a4e] leading-snug">Independent hardware trip: If T &gt; 33°C or Tank &lt; 15%, pulse buzzer GPIO 2.</span>
          </div>

          <div class="p-4 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] flex flex-col justify-between gap-3 shadow-[2px_2px_0px_#33272a]">
            <div class="flex items-center justify-between">
              <span class="w-7 h-7 rounded-full bg-[#ff8ba7] text-[#33272a] border border-[#33272a] font-bold text-xs flex items-center justify-center font-mono">6</span>
              <span class="material-symbols-outlined text-[18px] text-[#5c2438]">send</span>
            </div>
            <span class="font-ds-quilter text-xs font-bold text-[#33272a] leading-tight">Payload Post</span>
            <span class="text-[11px] text-[#594a4e] leading-snug">Marshal structured JSON packet and push to Ingestion Gateway via TCP/UDP.</span>
          </div>

          <div class="p-4 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] flex flex-col justify-between gap-3 shadow-[2px_2px_0px_#33272a]">
            <div class="flex items-center justify-between">
              <span class="w-7 h-7 rounded-full bg-[#c3f0ca] text-[#1d3d23] border border-[#33272a] font-bold text-xs flex items-center justify-center font-mono">7</span>
              <span class="material-symbols-outlined text-[18px] text-[#1d3d23]">pets</span>
            </div>
            <span class="font-ds-quilter text-xs font-bold text-[#33272a] leading-tight">Pet Watchdog</span>
            <span class="text-[11px] text-[#594a4e] leading-snug">Feed WDT heartbeat, release RTOS semaphore, and yield task to sleep state.</span>
          </div>

        </div>
      </div>

      <!-- Prototype Component Specifications & Pin Allocations (BOM Table) -->
      <div class="cyber-card p-6 sm:p-7 flex flex-col gap-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#33272a]/15">
          <div>
            <span class="font-ds-quilter text-xs uppercase font-bold tracking-wider text-[#594a4e]">ENGINEERING CLINICS HARDWARE BOM • REV 1.4 BASELINE</span>
            <h3 class="font-aurine text-2xl text-[#33272a] font-bold mt-1">Prototype Component Specifications &amp; Pin Allocations</h3>
          </div>
          <span class="cyber-badge-pink px-3 py-1 font-mono text-xs font-bold self-start sm:self-auto">
            Total Subsystem BOM Cost: ~$28.40 USD
          </span>
        </div>

        <div class="overflow-x-auto border-1.5 border-[#33272a] rounded-xl shadow-[2px_2px_0px_#33272a]">
          <table class="w-full text-left font-mono text-xs">
            <thead class="bg-[#faeee7] text-[#33272a] uppercase tracking-wider border-b-1.5 border-[#33272a]">
              <tr>
                <th class="py-3 px-4 font-bold">Component &amp; Model</th>
                <th class="py-3 px-4 font-bold font-sans">Electrical Specs</th>
                <th class="py-3 px-4 font-bold">Voltage</th>
                <th class="py-3 px-4 font-bold">Pin / Bus Binding</th>
                <th class="py-3 px-4 font-bold font-sans">Agricultural Application</th>
                <th class="py-3 px-4 font-bold">Clinics Verification</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#33272a]/20 bg-[#fffffe]">
              ${BOM_DATA.map(item => `
                <tr class="hover:bg-[#f2dfd5] transition-colors">
                  <td class="py-3 px-4 font-bold text-[#33272a] font-ds-quilter">${item.component}</td>
                  <td class="py-3 px-4 text-[#594a4e] font-sans">${item.specs}</td>
                  <td class="py-3 px-4 text-[#33272a] font-bold">${item.voltage}</td>
                  <td class="py-3 px-4 text-[#5c2438] font-bold">${item.pin}</td>
                  <td class="py-3 px-4 text-[#594a4e] font-sans">${item.application}</td>
                  <td class="py-3 px-4">
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#c3f0ca] text-[#1d3d23] border border-[#33272a] text-[11px] font-bold">
                      <span class="w-1.5 h-1.5 rounded-full bg-[#1d3d23]"></span>
                      ${item.status}
                    </span>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Bottom Split: Avian THI Formulation & Academic Roadmap -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-4">
        
        <!-- THI Formulation Box (6 cols) -->
        <div class="lg:col-span-6 cyber-card p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div class="flex flex-col gap-3">
            <div class="flex items-center justify-between">
              <span class="font-ds-quilter text-xs uppercase tracking-wider text-[#5c2438] font-bold">Mathematical Telemetry Model</span>
              <span class="cyber-badge-mint px-2 py-0.5 font-mono text-[11px] font-bold">ALGO: THI-NOAA-POULTRY</span>
            </div>
            <h3 class="font-aurine text-2xl text-[#33272a] font-bold">Avian Temperature-Humidity Index (THI) Formulation</h3>
            <p class="font-body-sm text-xs text-[#594a4e] leading-relaxed">
              Poultry dissipate heat primarily through evaporative panting because birds lack sweat glands. When high ambient dry-bulb temperature intersects elevated relative humidity, mortality rates surge exponentially. The edge gateway calculates this formula every 5 seconds:
            </p>
          </div>

          <!-- Formula Box -->
          <div class="p-4 rounded-xl bg-[#faeee7] border-2 border-[#33272a] font-mono text-center text-[#33272a] font-bold text-sm sm:text-base shadow-[2px_2px_0px_#33272a]">
            THI = (1.8 × T + 32) - [(0.55 - 0.0055 × RH) × (1.8 × T - 26)]
          </div>

          <!-- Classification Bands -->
          <div class="grid grid-cols-3 gap-3 text-center text-xs">
            <div class="p-3 rounded-xl bg-[#c3f0ca] border-1.5 border-[#33272a] shadow-[2px_2px_0px_#33272a]">
              <span class="font-bold block font-ds-quilter text-[#1d3d23]">NORMAL STATE</span>
              <span class="font-mono text-xs font-bold block mt-1">THI &lt; 70</span>
              <span class="block text-[11px] text-[#594a4e] mt-0.5">Optimum Comfort</span>
            </div>
            <div class="p-3 rounded-xl bg-[#ffc6c7] border-1.5 border-[#33272a] shadow-[2px_2px_0px_#33272a]">
              <span class="font-bold block font-ds-quilter text-[#5c2438]">THERMAL ALERT</span>
              <span class="font-mono text-xs font-bold block mt-1">70 – 78</span>
              <span class="block text-[11px] text-[#594a4e] mt-0.5">Mist Fans Engage</span>
            </div>
            <div class="p-3 rounded-xl bg-[#ff8ba7] border-1.5 border-[#33272a] shadow-[2px_2px_0px_#33272a]">
              <span class="font-bold block font-ds-quilter text-[#33272a]">CRITICAL THREAT</span>
              <span class="font-mono text-xs font-bold block mt-1">THI &gt; 78</span>
              <span class="block text-[11px] text-[#33272a] mt-0.5 font-bold">Emergency Siren</span>
            </div>
          </div>
        </div>

        <!-- Academic Development & Field Deployment Trajectory (6 cols) -->
        <div class="lg:col-span-6 cyber-card p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div class="flex flex-col gap-2">
            <div class="flex items-center justify-between">
              <span class="font-ds-quilter text-xs uppercase tracking-wider text-[#5c2438] font-bold">Project Roadmap</span>
              <span class="cyber-badge-pink px-2.5 py-0.5 font-mono text-[11px] font-bold">Milestone 2 of 3 Complete</span>
            </div>
            <h3 class="font-aurine text-2xl text-[#33272a] font-bold">Academic Development &amp; Field Deployment Trajectory</h3>
          </div>

          <div class="flex flex-col gap-3">
            <!-- Phase 1 -->
            <div class="flex items-start gap-3 p-3.5 rounded-xl bg-[#c3f0ca]/40 border-1.5 border-[#33272a]">
              <span class="material-symbols-outlined text-[20px] text-[#1d3d23] mt-0.5 shrink-0">task_alt</span>
              <div class="flex flex-col">
                <span class="font-ds-quilter text-xs font-bold text-[#33272a]">Phase 1: Simulated Pipeline &amp; UI Architecture (Complete)</span>
                <span class="text-xs text-[#594a4e] mt-0.5 leading-relaxed">Dynamic multi-shed dashboard, mathematical stress indices, local failover simulation loops, and Cybercore luxury UI design.</span>
              </div>
            </div>

            <!-- Phase 2 -->
            <div class="flex items-start gap-3 p-3.5 rounded-xl bg-[#ffc6c7]/40 border-1.5 border-[#33272a]">
              <span class="material-symbols-outlined text-[20px] text-[#5c2438] mt-0.5 shrink-0">pending</span>
              <div class="flex flex-col">
                <span class="font-ds-quilter text-xs font-bold text-[#33272a]">Phase 2: Physical Flashing &amp; Shed Bench Trials (Current)</span>
                <span class="text-xs text-[#594a4e] mt-0.5 leading-relaxed">Flashing final FreeRTOS C++ code to physical ESP32 DevKit; bench-top validation with real DHT22 and HC-SR04 sonar test rig.</span>
              </div>
            </div>

            <!-- Phase 3 -->
            <div class="flex items-start gap-3 p-3.5 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a]">
              <span class="material-symbols-outlined text-[20px] text-[#594a4e] mt-0.5 shrink-0">schedule</span>
              <div class="flex flex-col">
                <span class="font-ds-quilter text-xs font-bold text-[#33272a]">Phase 3: TinyML Edge Acoustic Vocalization (Future Scope)</span>
                <span class="text-xs text-[#594a4e] mt-0.5 leading-relaxed">Deployment of an on-device spectrogram classifier running a quantized CNN to isolate chicken respiratory rales and coughing frequencies.</span>
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between pt-3 border-t border-[#33272a]/20 text-[#594a4e] text-xs font-ds-quilter font-bold">
            <span>Target Evaluation: <b class="text-[#33272a]">Spring Capstone Symposium</b></span>
            <span>Review Panel: <b class="text-[#33272a]">AgriTech Clinic</b></span>
          </div>
        </div>

      </div>

    </div>
  `;
}
