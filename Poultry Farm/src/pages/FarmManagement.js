// AvianPulse IoT - Farm & House Configuration Page
// Complete flock lifecycle management, microclimate setpoints, and ESP32 actuator rules

import { showToast } from '../components/Toast.js';

export function renderFarmManagement(state) {
  return `
    <div class="flex flex-col gap-8 w-full max-w-[1600px] mx-auto">
      
      <!-- Header & Action Bar -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div class="flex flex-col gap-1">
          <div class="flex items-center gap-2 text-[#594a4e] font-ds-quilter text-xs uppercase tracking-wider font-bold">
            <span>Facilities</span>
            <span>/</span>
            <span class="text-[#ff8ba7]">Zone B Microclimate</span>
            <span>/</span>
            <span class="text-[#33272a]">Settings</span>
          </div>
          <h1 class="font-aurine text-3xl sm:text-4xl text-[#33272a] font-bold tracking-tight">Farm &amp; House Configuration</h1>
          <p class="font-body-md text-sm text-[#594a4e] max-w-3xl leading-relaxed">
            Configure poultry sheds, flock lifecycle tracking, and microclimate environmental thresholds for automated telemetry alerts and ESP32 hardware actuator loops.
          </p>
        </div>

        <!-- Quick Action Controls -->
        <div class="flex items-center gap-3 flex-wrap">
          <button class="cyber-btn-white px-4 py-2 text-xs font-semibold flex items-center gap-1.5"
                  onclick="window.discardFarmConfig()"
                  type="button">
            <span class="material-symbols-outlined text-[16px]">history</span>
            <span>Discard</span>
          </button>
          
          <button class="cyber-btn-mint px-4 py-2 text-xs font-semibold flex items-center gap-1.5"
                  onclick="window.exportFarmProfileJSON()"
                  type="button">
            <span class="material-symbols-outlined text-[16px]">code</span>
            <span>Export Profile JSON</span>
          </button>

          <button class="cyber-btn-pink px-5 py-2 text-xs font-bold flex items-center gap-1.5"
                  onclick="window.saveFarmConfiguration()"
                  type="button">
            <span class="material-symbols-outlined text-[16px]">verified</span>
            <span>Save Configuration</span>
          </button>
        </div>
      </div>

      <!-- Metric Summary Grid (4 Cards) -->
      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <!-- Card 1: Active Sheds -->
        <div class="cyber-card p-5 flex flex-col justify-between relative overflow-hidden group">
          <div class="flex items-center justify-between text-[#594a4e]">
            <span class="font-ds-quilter text-[11px] tracking-wider uppercase font-bold text-[#594a4e]">Active Monitored Shed</span>
            <span class="material-symbols-outlined text-[22px] text-[#ff8ba7]">warehouse</span>
          </div>
          <div class="my-3 flex flex-col">
            <span class="font-aurine text-2xl font-bold text-[#33272a]">Shed 04 (Brooder)</span>
            <span class="font-body-sm text-xs text-[#594a4e] mt-1">3 Active Bio-Secure Sheds on Site</span>
          </div>
          <div class="pt-2 border-t border-[#33272a]/20 flex items-center justify-between">
            <span class="inline-flex items-center gap-1.5 font-ds-quilter text-[11px] text-[#33272a] font-bold">
              <span class="w-2 h-2 rounded-full bg-[#c3f0ca] border border-[#33272a]"></span> Sync: Nominal
            </span>
            <span class="cyber-badge-mint px-2 py-0.5 text-[10px]">Zone B</span>
          </div>
        </div>

        <!-- Card 2: Current Flock -->
        <div class="cyber-card p-5 flex flex-col justify-between relative overflow-hidden group">
          <div class="flex items-center justify-between text-[#594a4e]">
            <span class="font-ds-quilter text-[11px] tracking-wider uppercase font-bold text-[#594a4e]">Current Flock Batch</span>
            <span class="material-symbols-outlined text-[22px] text-[#33272a]">cruelty_free</span>
          </div>
          <div class="my-3 flex flex-col">
            <span class="font-aurine text-2xl font-bold text-[#33272a]">Cobb 500 Broilers</span>
            <span class="font-body-sm text-xs text-[#594a4e] mt-1">4,200 Birds • Day 28 of 42 (Finisher I)</span>
          </div>
          <div class="pt-2 border-t border-[#33272a]/20 flex items-center justify-between">
            <div class="w-full bg-[#faeee7] border border-[#33272a] rounded-full h-2.5 overflow-hidden mr-2">
              <div class="bg-[#ff8ba7] h-full" style="width: 66.6%;"></div>
            </div>
            <span class="font-mono text-xs text-[#33272a] font-bold">67%</span>
          </div>
        </div>

        <!-- Card 3: Target Environmental Envelope -->
        <div class="cyber-card p-5 flex flex-col justify-between relative overflow-hidden group">
          <div class="flex items-center justify-between text-[#594a4e]">
            <span class="font-ds-quilter text-[11px] tracking-wider uppercase font-bold text-[#594a4e]">Target Envelope</span>
            <span class="material-symbols-outlined text-[22px] text-[#ff8ba7]">thermostat</span>
          </div>
          <div class="my-3 flex flex-col">
            <span class="font-aurine text-2xl font-bold text-[#33272a]">24.0°C – 31.0°C</span>
            <span class="font-body-sm text-xs text-[#594a4e] mt-1">RH: 50% – 70% | NH₃ &lt; 20 ppm</span>
          </div>
          <div class="pt-2 border-t border-[#33272a]/20 flex items-center justify-between">
            <span class="cyber-badge-pink px-2 py-0.5 text-[10px] font-bold">Auto-Decline: ON</span>
            <span class="font-mono text-xs text-[#594a4e] font-semibold">Brooder Cycle</span>
          </div>
        </div>

        <!-- Card 4: Hardware Connection -->
        <div class="cyber-card p-5 flex flex-col justify-between relative overflow-hidden group">
          <div class="flex items-center justify-between text-[#594a4e]">
            <span class="font-ds-quilter text-[11px] tracking-wider uppercase font-bold text-[#594a4e]">Telemetry Pipeline</span>
            <span class="material-symbols-outlined text-[22px] text-[#33272a]">developer_board</span>
          </div>
          <div class="my-3 flex flex-col">
            <div class="flex items-center justify-between">
              <span class="font-aurine text-2xl font-bold text-[#33272a]">ESP32 DevKit V1</span>
              <span class="cyber-badge-mint px-2 py-0.5 text-[10px] font-bold tracking-wider">DEMO</span>
            </div>
            <span class="font-body-sm text-xs text-[#594a4e] mt-1">UDP Socket Emulation :8080</span>
          </div>
          <div class="pt-2 border-t border-[#33272a]/20 flex items-center justify-between">
            <span class="font-ds-quilter text-[11px] text-[#33272a] font-bold flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-[#c3f0ca] border border-[#33272a] animate-ping"></span> Real-time Streaming
            </span>
            <span class="font-mono text-xs text-[#594a4e] font-bold">192.168.4.1</span>
          </div>
        </div>
      </div>

      <!-- Main Configuration Form Grid -->
      <form class="flex flex-col gap-8" id="farmConfigForm" onsubmit="event.preventDefault(); window.saveFarmConfiguration();">
        
        <!-- Section 1 & 2 Layout: Facility Info and Flock Parameters in 2 Columns -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <!-- Left: Farm & Facility Profile (5 cols) -->
          <div class="lg:col-span-5 flex flex-col">
            <div class="cyber-card p-6 flex flex-col gap-5 h-full">
              <div class="flex items-center justify-between pb-2 border-b border-[#33272a]/15">
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-[#33272a] text-[22px]">corporate_fare</span>
                  <h2 class="font-aurine text-xl text-[#33272a] font-bold">Farm &amp; Facility Profile</h2>
                </div>
                <span class="cyber-badge-pink px-2.5 py-0.5 text-xs font-bold">Bio-Secure</span>
              </div>

              <!-- Farm Facility Image Asset Card -->
              <div class="relative w-full h-44 rounded-xl overflow-hidden border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a]">
                <img class="w-full h-full object-cover"
                     alt="Bio-secure research poultry broiler shed"
                     src="https://lh3.googleusercontent.com/aida-public/AB6AXuCc6T6bu6-jGAowJMxz7uQ4ywYUKNlVOJy3ZD3Phivafb3AMS7t8dGhEV0qjL6eLdwMgHv8PYeel0tZz9b2FEVpkUeS-xqdWGVilavhYHob2OCmfHKZ2EkwoERLMoLqWt1bPIjLT-AOsTJOuyVAjfwBaU6oW6Cb28qBkMZs3qVSV1r6xMT02qzkEiJjJ3Wsy_C-1hybJkJfJO61-U5JCPzBP3vqsMo3db7vMnKctwqLB3pGAVhSIsNVaQ"/>
                <div class="absolute inset-0 bg-gradient-to-t from-[#33272a]/85 via-[#33272a]/20 to-transparent flex items-end p-3">
                  <div class="flex flex-col text-[#fffffe]">
                    <span class="font-ds-quilter text-xs font-bold">Department of Agricultural Engineering</span>
                    <span class="font-body-sm text-xs opacity-90">B.Tech Clinics Prototype Installation #04</span>
                  </div>
                </div>
              </div>

              <div class="flex flex-col gap-4">
                <label class="flex flex-col gap-1.5">
                  <span class="font-ds-quilter text-xs text-[#33272a] font-bold uppercase tracking-wider">Registered Facility Name</span>
                  <input class="w-full" id="cfgFarmName" type="text" value="GreenValley Avian Research Facility"/>
                </label>

                <label class="flex flex-col gap-1.5">
                  <span class="font-ds-quilter text-xs text-[#33272a] font-bold uppercase tracking-wider">Facility Geolocation &amp; Zone</span>
                  <div class="flex items-center gap-2">
                    <input class="flex-1" id="cfgFarmLocation" type="text" value="Shed Zone B, Lat: 11.0168° N, Long: 76.9558° E (Coimbatore, TN)"/>
                    <button class="cyber-btn-white h-10 w-10 flex items-center justify-center shrink-0"
                            type="button" title="View Geolocation" onclick="showToast('GPS Locked', 'Coimbatore Bio-Research Cluster confirmed.', 'info')">
                      <span class="material-symbols-outlined text-[18px]">my_location</span>
                    </button>
                  </div>
                </label>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label class="flex flex-col gap-1.5">
                    <span class="font-ds-quilter text-xs text-[#33272a] font-bold uppercase tracking-wider">Facility Supervisor</span>
                    <input id="cfgSupervisor" type="text" value="Er. Vignesh R."/>
                    <span class="text-[11px] text-[#594a4e] font-mono">clinics-eval@avianpulse.internal</span>
                  </label>

                  <label class="flex flex-col gap-1.5">
                    <span class="font-ds-quilter text-xs text-[#33272a] font-bold uppercase tracking-wider">Emergency Dispatcher</span>
                    <input id="cfgEmergencyContact" type="tel" value="+91 98765 43210"/>
                    <span class="text-[11px] text-[#594a4e] font-mono">SMS &amp; Webhook Alert Sink</span>
                  </label>
                </div>

                <div class="p-3.5 rounded-lg bg-[#faeee7] border border-[#33272a] flex items-start gap-2.5 mt-1">
                  <span class="material-symbols-outlined text-[#5c2438] text-[20px] shrink-0 mt-0.5">verified_user</span>
                  <div class="flex flex-col text-xs text-[#594a4e] leading-relaxed">
                    <span class="font-bold text-[#33272a]">Automated Fallback Watchdog</span>
                    <span>Sensor dropouts exceeding 60s trigger SMS fallback to supervisor mobile automatically.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Right: Shed 04 & Flock Lifecycle Parameters (7 cols) -->
          <div class="lg:col-span-7 flex flex-col">
            <div class="cyber-card p-6 flex flex-col gap-5 h-full">
              <div class="flex items-center justify-between pb-2 border-b border-[#33272a]/15">
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-[#33272a] text-[22px]">egg</span>
                  <h2 class="font-aurine text-xl text-[#33272a] font-bold">Shed 04 Lifecycle &amp; Batch Metrics</h2>
                </div>
                <div class="flex items-center gap-2">
                  <span class="cyber-badge-mint px-2 py-0.5 text-xs font-mono font-bold">SHED-04-SOUTH</span>
                  <span class="cyber-badge-pink px-2 py-0.5 text-xs font-bold">FLOCK #12</span>
                </div>
              </div>

              <!-- Broiler & Feed Silo Photos -->
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div class="sm:col-span-2 relative h-44 rounded-xl overflow-hidden border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a]">
                  <img class="w-full h-full object-cover"
                       alt="Healthy Cobb 500 broiler flock"
                       src="https://lh3.googleusercontent.com/aida-public/AB6AXuADXaYV4u_dNamAB1Nl893MpMH-v_vdFz9NG3Hd76kEY7oVl60tzGrMiNK5tZq0zLPQvaa5nFFKCXX5OJ_FGlSPfZik94h85Ji97Nm84mu5R3TBfZ-yOHdupoGplAVRblWdJDRsYaU_230bdAif9dDWjqc1vYkmpcR-Hcqay9h5XgAEyzBHoc3qlYKf70irT1xbVK7-A0hQySmQz02U6G0_MAONtfeKsRE9pa0iuMM7s9zEPbz0Z4AXeQ"/>
                  <div class="absolute bottom-2 left-2 px-2.5 py-1 rounded bg-[#33272a]/85 backdrop-blur-sm text-[#fffffe] text-[11px] font-mono font-bold flex items-center gap-1.5 border border-[#33272a]">
                    <span class="material-symbols-outlined text-[14px] text-[#ff8ba7]">photo_camera</span>
                    <span>Camera Node Cam-04 South</span>
                  </div>
                </div>

                <div class="relative h-44 rounded-xl overflow-hidden border-2 border-[#33272a] shadow-[2px_2px_0px_#33272a]">
                  <img class="w-full h-full object-cover"
                       alt="Ultrasonic sensors on silo"
                       src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIyKoWqk8QtgOTxONdZjj_W2YhJt_iNzpyHMrWfxuObjZmn52Ug2CbkGytLsY3TXwAviMT2NQaZ07DJrQ_hEhV7wLmVbjQNAUDIl487sM9ooD9b28taW-2rmNdwGZYFbFMycZ8mAZ-bD7Tyak7fZotvcryj0weANtdmQNgO6cEp3SuqyHFULjR2nI4LCDVhq9rUZ-Nrio5P4eD2wLYM5ATG1e-6_s5gToV0uRZgZfTLGBRRZzNx_YITw"/>
                  <div class="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-[#33272a]/85 backdrop-blur-sm text-[#fffffe] text-[10px] font-mono font-bold border border-[#33272a]">
                    <span>HC-SR04 Tank Pod</span>
                  </div>
                </div>
              </div>

              <!-- Batch Details Form Fields -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label class="flex flex-col gap-1.5">
                  <span class="font-ds-quilter text-xs text-[#33272a] font-bold uppercase tracking-wider">Poultry Genetic Strain</span>
                  <select>
                    <option selected value="cobb500">Cobb 500 (Fast-Growing Broiler)</option>
                    <option value="ross308">Ross 308 (High Breast Meat Yield)</option>
                    <option value="hubbardclassic">Hubbard Classic (Robust Heat Tolerant)</option>
                    <option value="countrybird">Kadaknath / Desi Country Chicken</option>
                  </select>
                </label>

                <label class="flex flex-col gap-1.5">
                  <span class="font-ds-quilter text-xs text-[#33272a] font-bold uppercase tracking-wider">Litter Bedding Material</span>
                  <select>
                    <option selected value="pine">Pine Wood Shavings (Depth: 75 mm)</option>
                    <option value="ricehusk">Kiln-Dried Rice Husk (Depth: 60 mm)</option>
                    <option value="peanut">Chopped Peanut Hulls (Depth: 50 mm)</option>
                  </select>
                </label>

                <label class="flex flex-col gap-1.5">
                  <span class="font-ds-quilter text-xs text-[#33272a] font-bold uppercase tracking-wider">Flock Placement Date</span>
                  <input type="date" value="2025-04-20"/>
                  <div class="flex items-center justify-between text-[#594a4e] text-xs">
                    <span>Flock Age: <strong class="text-[#33272a] font-bold">Day 28 of 42</strong></span>
                    <span class="text-[#5c2438] font-bold">Phase: Finisher I</span>
                  </div>
                </label>

                <label class="flex flex-col gap-1.5">
                  <span class="font-ds-quilter text-xs text-[#33272a] font-bold uppercase tracking-wider">Target Harvest Weight</span>
                  <div class="relative">
                    <input class="w-full pr-20" type="text" value="2.40 kg @ Day 42"/>
                    <span class="absolute right-3 top-2.5 text-xs text-[#594a4e] font-mono font-bold">FCR: 1.58</span>
                  </div>
                  <span class="text-[11px] text-[#594a4e]">Projected harvest: 2025-06-01</span>
                </label>

                <label class="flex flex-col gap-1.5">
                  <span class="font-ds-quilter text-xs text-[#33272a] font-bold uppercase tracking-wider">Initial Intake Flock Count</span>
                  <input type="number" value="4250"/>
                </label>

                <label class="flex flex-col gap-1.5">
                  <span class="font-ds-quilter text-xs text-[#33272a] font-bold uppercase tracking-wider">Current Bird Count (Estimated)</span>
                  <div class="flex items-center gap-2">
                    <input class="flex-1" type="number" value="4200"/>
                    <div class="h-10 px-3 rounded-lg bg-[#c3f0ca] border-1.5 border-[#33272a] flex items-center justify-center text-xs text-[#1d3d23] font-bold whitespace-nowrap shadow-[1px_1px_0px_#33272a]">
                      1.18% Mort.
                    </div>
                  </div>
                  <span class="text-[11px] text-[#1d3d23] font-semibold flex items-center gap-1">
                    <span class="material-symbols-outlined text-[14px]">check</span> Low mortality — Within standard clinical limit (&lt;3.5%)
                  </span>
                </label>
              </div>
            </div>
          </div>

        </div>

        <!-- Section 3: Microclimate Alert Thresholds & Tank Setpoints -->
        <div class="cyber-card p-6 flex flex-col gap-5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#33272a]/15">
            <div>
              <h2 class="font-aurine text-2xl text-[#33272a] font-bold">Microclimate Alert Thresholds &amp; Tank Setpoints</h2>
              <p class="font-body-sm text-xs text-[#594a4e] mt-0.5">Interactive boundary levels triggering edge sirens, dashboard notifications, and cooling fan relays.</p>
            </div>
            <span class="cyber-badge-pink px-3 py-1 text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto">
              <span class="material-symbols-outlined text-[16px]">thermostat_auto</span>
              Brooder Age Offset: -0.5°C / Wk Active
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            
            <!-- Card 1: Temperature -->
            <div class="p-5 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] flex flex-col justify-between gap-4 shadow-[2px_2px_0px_#33272a]">
              <div class="flex items-center justify-between">
                <span class="font-ds-quilter text-sm font-bold text-[#33272a] flex items-center gap-1.5">
                  <span class="material-symbols-outlined text-[18px] text-[#ff8ba7]">thermostat</span> Temperature
                </span>
                <span class="px-2 py-0.5 rounded bg-[#fffffe] border border-[#33272a] font-mono text-[10px] font-bold">DHT22 Node</span>
              </div>
              <div class="flex items-baseline justify-between">
                <span class="font-mono text-xl font-bold text-[#33272a]">24.0°C – 31.0°C</span>
                <span class="text-[11px] text-[#594a4e] font-semibold">Nominal Range</span>
              </div>
              <div class="flex flex-col gap-2 text-xs">
                <div class="flex items-center justify-between">
                  <span class="text-[#594a4e]">Lower Critical Siren:</span>
                  <input class="w-20 text-right font-mono font-bold text-[#d93845]" type="number" step="0.5" value="20.0"/>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-[#594a4e]">Target Minimum:</span>
                  <input class="w-20 text-right font-mono font-bold text-[#33272a]" type="number" step="0.5" value="24.0"/>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-[#594a4e]">Target Maximum:</span>
                  <input class="w-20 text-right font-mono font-bold text-[#33272a]" type="number" step="0.5" value="31.0"/>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-[#594a4e]">Upper Critical Fan 2:</span>
                  <input class="w-20 text-right font-mono font-bold text-[#d93845]" type="number" step="0.5" value="33.0"/>
                </div>
              </div>
              <span class="text-[10px] text-[#594a4e]">Automatic gradual decrement for broiler feathering.</span>
            </div>

            <!-- Card 2: Humidity -->
            <div class="p-5 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] flex flex-col justify-between gap-4 shadow-[2px_2px_0px_#33272a]">
              <div class="flex items-center justify-between">
                <span class="font-ds-quilter text-sm font-bold text-[#33272a] flex items-center gap-1.5">
                  <span class="material-symbols-outlined text-[18px] text-[#5c2438]">humidity_percentage</span> Humidity (RH)
                </span>
                <span class="px-2 py-0.5 rounded bg-[#fffffe] border border-[#33272a] font-mono text-[10px] font-bold">% RH</span>
              </div>
              <div class="flex items-baseline justify-between">
                <span class="font-mono text-xl font-bold text-[#33272a]">50% – 70% RH</span>
                <span class="text-[11px] text-[#594a4e] font-semibold">Safe Litter Band</span>
              </div>
              <div class="flex flex-col gap-2 text-xs">
                <div class="flex items-center justify-between">
                  <span class="text-[#594a4e]">Lower Limit (Dust):</span>
                  <input class="w-20 text-right font-mono font-bold text-[#d93845]" type="number" value="45"/>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-[#594a4e]">Optimal Low:</span>
                  <input class="w-20 text-right font-mono font-bold text-[#1d3d23]" type="number" value="50"/>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-[#594a4e]">Optimal High:</span>
                  <input class="w-20 text-right font-mono font-bold text-[#1d3d23]" type="number" value="70"/>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-[#594a4e]">Upper Limit (Wet Spikes):</span>
                  <input class="w-20 text-right font-mono font-bold text-[#d93845]" type="number" value="75"/>
                </div>
              </div>
              <span class="text-[10px] text-[#594a4e]">&gt;75% fosters coccidia &amp; toxic ammonia gas release.</span>
            </div>

            <!-- Card 3: Water Reservoir -->
            <div class="p-5 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] flex flex-col justify-between gap-4 shadow-[2px_2px_0px_#33272a]">
              <div class="flex items-center justify-between">
                <span class="font-ds-quilter text-sm font-bold text-[#33272a] flex items-center gap-1.5">
                  <span class="material-symbols-outlined text-[18px] text-[#ff8ba7]">water_drop</span> Water Reservoir
                </span>
                <span class="px-2 py-0.5 rounded bg-[#fffffe] border border-[#33272a] font-mono text-[10px] font-bold">HC-SR04</span>
              </div>
              <div class="flex items-baseline justify-between">
                <span class="font-mono text-xl font-bold text-[#33272a]">Headspace cm</span>
                <span class="text-[11px] text-[#594a4e] font-semibold">Tank H: 120 cm</span>
              </div>
              <div class="flex flex-col gap-2 text-xs">
                <div class="flex items-center justify-between">
                  <span class="text-[#594a4e]">Crit Empty (&lt;150L):</span>
                  <div class="flex items-center gap-1">
                    <span class="font-mono">&gt;</span>
                    <input class="w-16 text-right font-mono font-bold text-[#d93845]" type="number" value="95"/>
                    <span>cm</span>
                  </div>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-[#594a4e]">Low Water Warning:</span>
                  <div class="flex items-center gap-1">
                    <span class="font-mono">&gt;</span>
                    <input class="w-16 text-right font-mono font-bold text-[#ff8ba7]" type="number" value="70"/>
                    <span>cm</span>
                  </div>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-[#594a4e]">Nominal Full Tank:</span>
                  <div class="flex items-center gap-1">
                    <span class="font-mono">&lt;</span>
                    <input class="w-16 text-right font-mono font-bold text-[#1d3d23]" type="number" value="25"/>
                    <span>cm</span>
                  </div>
                </div>
                <div class="flex items-center justify-between pt-1">
                  <span class="text-[#594a4e]">Solenoid Auto-Refill:</span>
                  <span class="cyber-badge-mint px-2 py-0.5 text-[10px] font-bold">Enabled</span>
                </div>
              </div>
              <span class="text-[10px] text-[#594a4e]">HC-SR04 sonar ping calibrated every 5s on GPIO 12/14.</span>
            </div>

            <!-- Card 4: Feed Silo Hopper -->
            <div class="p-5 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] flex flex-col justify-between gap-4 shadow-[2px_2px_0px_#33272a]">
              <div class="flex items-center justify-between">
                <span class="font-ds-quilter text-sm font-bold text-[#33272a] flex items-center gap-1.5">
                  <span class="material-symbols-outlined text-[18px] text-[#33272a]">grain</span> Feed Silo Hopper
                </span>
                <span class="px-2 py-0.5 rounded bg-[#fffffe] border border-[#33272a] font-mono text-[10px] font-bold">Sonar Pod 2</span>
              </div>
              <div class="flex items-baseline justify-between">
                <span class="font-mono text-xl font-bold text-[#33272a]">Distance Set</span>
                <span class="text-[11px] text-[#594a4e] font-semibold">Silo Cap: 1.5 Ton</span>
              </div>
              <div class="flex flex-col gap-2 text-xs">
                <div class="flex items-center justify-between">
                  <span class="text-[#594a4e]">Refill Notification:</span>
                  <div class="flex items-center gap-1">
                    <span class="font-mono">&gt;</span>
                    <input class="w-16 text-right font-mono font-bold text-[#d93845]" type="number" value="80"/>
                    <span>cm</span>
                  </div>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-[#594a4e]">Hopper Warning Cap:</span>
                  <div class="flex items-center gap-1">
                    <span class="font-mono">&gt;</span>
                    <input class="w-16 text-right font-mono font-bold text-[#ff8ba7]" type="number" value="60"/>
                    <span>cm</span>
                  </div>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-[#594a4e]">Calculated Stock:</span>
                  <span class="font-mono text-sm font-bold text-[#33272a]">870 kg left</span>
                </div>
                <div class="flex items-center justify-between pt-1">
                  <span class="text-[#594a4e]">Auger Conveyor Lock:</span>
                  <span class="cyber-badge-blush px-2 py-0.5 text-[10px] font-bold">Auto-Stop</span>
                </div>
              </div>
              <span class="text-[10px] text-[#594a4e]">Triggers poultry feed distributor supplier re-order alerts.</span>
            </div>

          </div>
        </div>

        <!-- Section 4: ESP32 Actuators & Reviewer Context Split Bento -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <!-- Actuator Rules (7 cols) -->
          <div class="lg:col-span-7 cyber-card p-6 flex flex-col justify-between gap-5">
            <div>
              <div class="flex items-center justify-between pb-2 border-b border-[#33272a]/15">
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-[22px] text-[#33272a]">toggle_on</span>
                  <h3 class="font-aurine text-xl text-[#33272a] font-bold">ESP32 Onboard Actuator &amp; Hardware Rules</h3>
                </div>
                <span class="cyber-badge-mint px-2.5 py-0.5 text-xs font-mono font-bold">GPIO Routing</span>
              </div>
              <p class="font-body-sm text-xs text-[#594a4e] mt-2 leading-relaxed">
                Configure edge hardware triggers executing directly on the ESP32 microcontroller firmware even during Wi-Fi or LAN outages.
              </p>

              <div class="flex flex-col gap-3.5 mt-4">
                <!-- Rule 1: Piezo Buzzer -->
                <div class="flex items-center justify-between p-3.5 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] shadow-[2px_2px_0px_#33272a]">
                  <div class="flex items-start gap-3">
                    <span class="material-symbols-outlined text-[22px] text-[#33272a] mt-0.5">volume_up</span>
                    <div class="flex flex-col">
                      <span class="font-aurine text-base font-bold text-[#33272a]">Buzzer Edge Alarm (Passive Piezo on GPIO 23 / 19)</span>
                      <span class="text-xs text-[#594a4e] mt-0.5">Sounds resonant 2.4 kHz audible siren when Temperature exceeds 33.0°C or Water Reservoir is critical (&gt;95 cm headspace).</span>
                    </div>
                  </div>
                  <input type="checkbox" checked class="accent-[#ff8ba7] w-5 h-5 cursor-pointer ml-3">
                </div>

                <!-- Rule 2: Multi-LED Cues -->
                <div class="flex items-center justify-between p-3.5 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] shadow-[2px_2px_0px_#33272a]">
                  <div class="flex items-start gap-3">
                    <span class="material-symbols-outlined text-[22px] text-[#ff8ba7] mt-0.5">lightbulb</span>
                    <div class="flex flex-col">
                      <span class="font-aurine text-base font-bold text-[#33272a]">Diagnostic Multi-LED Telemetry Cues</span>
                      <span class="text-xs text-[#594a4e] mt-0.5">GPIO 2 (Blue) rhythmic heartbeat blink every 1000ms. GPIO 19 (Red) fast strobe during bio-acoustic respiratory or threshold breach.</span>
                    </div>
                  </div>
                  <input type="checkbox" checked class="accent-[#ff8ba7] w-5 h-5 cursor-pointer ml-3">
                </div>

                <!-- Rule 3: Exhaust Fan Stage 2 -->
                <div class="flex items-center justify-between p-3.5 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] shadow-[2px_2px_0px_#33272a]">
                  <div class="flex items-start gap-3">
                    <span class="material-symbols-outlined text-[22px] text-[#33272a] mt-0.5">mode_fan</span>
                    <div class="flex flex-col">
                      <span class="font-aurine text-base font-bold text-[#33272a]">Exhaust Fan Stage-2 Relay (GPIO 18 / 22)</span>
                      <span class="text-xs text-[#594a4e] mt-0.5">Triggers high-volume tunnel ventilation relay when sensor cluster exceeds 31.5°C or Ammonia exceeds 20 ppm.</span>
                    </div>
                  </div>
                  <input type="checkbox" checked class="accent-[#ff8ba7] w-5 h-5 cursor-pointer ml-3">
                </div>

                <!-- Rule 4: Polling Interval -->
                <div class="flex items-center justify-between p-3.5 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] shadow-[2px_2px_0px_#33272a]">
                  <div class="flex items-start gap-3">
                    <span class="material-symbols-outlined text-[22px] text-[#33272a] mt-0.5">history</span>
                    <div class="flex flex-col">
                      <span class="font-aurine text-base font-bold text-[#33272a]">Sensor Ingestion Interval</span>
                      <span class="text-xs text-[#594a4e] mt-0.5">Cycle duration for ultrasonic ping and DHT22 capture</span>
                    </div>
                  </div>
                  <select class="font-mono text-xs font-bold text-[#33272a] cursor-pointer ml-3">
                    <option value="1000">1,000 ms (Clinical Demo)</option>
                    <option value="5000" selected>5,000 ms (Production Standard)</option>
                    <option value="30000">30,000 ms (Low Power)</option>
                  </select>
                </div>
              </div>
            </div>

            <div class="pt-3 border-t border-[#33272a]/20 flex items-center justify-between text-[#594a4e] font-ds-quilter text-xs font-bold">
              <span>Actuator bus optocouplers: <b class="text-[#33272a]">Isolated (PC817)</b></span>
              <span class="text-[#5c2438]">Relay Board State: 24V Armed</span>
            </div>
          </div>

          <!-- Reviewer Context & Firmware JSON Preview (5 cols) -->
          <div class="lg:col-span-5 cyber-card p-6 flex flex-col justify-between gap-5">
            <div class="flex flex-col gap-4">
              <div class="flex items-center justify-between pb-2 border-b border-[#33272a]/15">
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-[22px] text-[#33272a]">school</span>
                  <h3 class="font-aurine text-xl text-[#33272a] font-bold">Engineering Clinics Context</h3>
                </div>
                <span class="cyber-badge-mint px-2.5 py-0.5 text-xs font-bold">B.Tech Evaluator</span>
              </div>

              <!-- Simulation Interoperability Note -->
              <div class="p-4 rounded-xl bg-[#faeee7] border-1.5 border-[#33272a] shadow-[2px_2px_0px_#33272a] flex flex-col gap-1.5">
                <span class="font-aurine text-sm font-bold text-[#33272a] flex items-center gap-1.5">
                  <span class="material-symbols-outlined text-[16px] text-[#ff8ba7]">info</span> Simulation Interoperability Note
                </span>
                <p class="font-body-sm text-xs text-[#594a4e] leading-relaxed">
                  Academic Demonstration Note: Threshold modifications adjusted above dynamically update the simulated sensor telemetry envelope bounds. When set values intersect simulated live data, instantaneous alert state triggers appear in the <strong>AI Risk &amp; Alerts</strong> center.
                </p>
                <span class="text-[11px] font-mono text-[#5c2438] font-bold mt-1">Demo Loop: Synthetic UDPSync Live Memory Heap</span>
              </div>

              <!-- Firmware JSON Payload Preview -->
              <div class="flex flex-col gap-1.5">
                <div class="flex items-center justify-between">
                  <span class="font-ds-quilter text-[11px] uppercase font-bold text-[#594a4e]">FIRMWARE JSON SETPOINT PAYLOAD</span>
                  <button type="button" class="text-[#ff8ba7] font-ds-quilter text-xs font-bold hover:underline"
                          onclick="showToast('Copied', 'JSON payload copied to clipboard.', 'info')">
                    Copy JSON
                  </button>
                </div>
                <pre class="bg-[#33272a] text-[#c3f0ca] border-2 border-[#33272a] p-3.5 rounded-xl font-mono text-[11px] overflow-x-auto leading-relaxed max-h-52 custom-scrollbar shadow-[2px_2px_0px_#33272a]">
{
  "shed": "SHED-04-SOUTH",
  "limits": {
    "temp_crit_high": 33.0,
    "temp_opt_band": [24.0, 31.0],
    "rh_band": [50.0, 70.0],
    "water_empty_dist_cm": 95.0,
    "feed_refill_dist_cm": 80.0
  },
  "actuators": {
    "gpio_buzzer": true,
    "gpio_fans_relay": true
  }
}
                </pre>
              </div>
            </div>

            <div class="flex items-center justify-between pt-3 border-t border-[#33272a]/20">
              <span class="font-mono text-xs text-[#594a4e] font-bold">Firmware Hash: #AP-2025-V12B</span>
              <button class="cyber-btn-pink px-4 py-2 text-xs font-bold flex items-center gap-1.5"
                      type="button" onclick="window.pushTestVector()">
                <span class="material-symbols-outlined text-[16px]">send</span>
                <span>Push Test Vector</span>
              </button>
            </div>
          </div>

        </div>

      </form>

    </div>
  `;
}

window.saveFarmConfiguration = function() {
  const farmName = document.getElementById('cfgFarmName')?.value || 'GreenValley Avian Research Facility';
  showToast('Configuration Saved', `Parameters for "${farmName}" committed to memory & simulated ESP32 loop.`, 'success');
};

window.discardFarmConfig = function() {
  showToast('Changes Discarded', 'Reverted configuration back to active Day 28 broiler setpoints.', 'info');
};

window.exportFarmProfileJSON = function() {
  const profile = {
    facility: "GreenValley Avian Research Facility",
    shedId: "SHED-04-SOUTH",
    cohort: "Cobb 500 Broilers",
    flockAgeDays: 28,
    targetWeightsKg: 2.40,
    thresholds: {
      tempRange: [24.0, 31.0],
      humidityRange: [50.0, 70.0],
      waterHeadspaceCm: 28.5
    },
    exportTimestamp: new Date().toISOString()
  };
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(profile, null, 2));
  const link = document.createElement('a');
  link.setAttribute('href', dataStr);
  link.setAttribute('download', 'AvianPulse_Farm_Config_Profile.json');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('Profile Exported', 'AvianPulse_Farm_Config_Profile.json generated.', 'success');
};

window.pushTestVector = function() {
  showToast('Vector Dispatched', 'Simulated 128-byte setpoint frame dispatched to ESP32 FreeRTOS queue.', 'success');
};
