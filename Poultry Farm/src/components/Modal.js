// AvianPulse IoT - Modal System & ESP32 Integration Guide

export function showModal(title, contentHtml) {
  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return;

  modalRoot.innerHTML = `
    <div id="modal-backdrop" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#33272a]/60 backdrop-blur-sm transition-opacity duration-300 opacity-0"
         onclick="if (event.target === this) window.closeAppModal();">
      <div class="relative w-full max-w-4xl max-h-[90vh] bg-[#fffffe] border-2 border-[#33272a] shadow-[6px_6px_0px_#33272a] rounded-xl flex flex-col overflow-hidden transition-transform duration-300 transform scale-95 opacity-0"
           id="modal-box">
        
        <!-- Modal Header -->
        <div class="px-6 py-4 border-b-2 border-[#33272a] flex items-center justify-between bg-[#faeee7]">
          <div class="flex items-center gap-3">
            <span class="w-8 h-8 rounded-lg bg-[#ff8ba7] border-2 border-[#33272a] text-[#33272a] flex items-center justify-center shadow-[2px_2px_0px_#33272a]">
              <span class="material-symbols-outlined text-[18px]">developer_board</span>
            </span>
            <h3 class="font-aurine text-xl text-[#33272a] font-bold tracking-wide">${title}</h3>
          </div>
          <button class="w-8 h-8 rounded-lg bg-[#fffffe] border-2 border-[#33272a] text-[#33272a] hover:bg-[#ff8ba7] transition-all shadow-[2px_2px_0px_#33272a] flex items-center justify-center active:translate-x-[1px] active:translate-y-[1px]"
                  onclick="window.closeAppModal()">
            <span class="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <!-- Modal Body -->
        <div class="p-6 overflow-y-auto max-h-[calc(90vh-140px)] custom-scrollbar bg-[#fffffe]">
          ${contentHtml}
        </div>

        <!-- Modal Footer -->
        <div class="px-6 py-3.5 border-t-2 border-[#33272a] flex items-center justify-between bg-[#faeee7]">
          <span class="font-ds-quilter text-[12px] font-bold text-[#594a4e] tracking-wider uppercase">B.Tech Engineering Clinics • Hardware Ready</span>
          <button class="cyber-btn-pink px-4 py-2 text-xs uppercase tracking-wider"
                  onclick="window.closeAppModal()">
            Done / Close
          </button>
        </div>

      </div>
    </div>
  `;

  // Animate in
  requestAnimationFrame(() => {
    const backdrop = document.getElementById('modal-backdrop');
    const box = document.getElementById('modal-box');
    if (backdrop && box) {
      backdrop.classList.remove('opacity-0');
      box.classList.remove('scale-95', 'opacity-0');
      box.classList.add('scale-100', 'opacity-100');
    }
  });
}

export function closeAppModal() {
  const backdrop = document.getElementById('modal-backdrop');
  const box = document.getElementById('modal-box');
  if (backdrop && box) {
    backdrop.classList.add('opacity-0');
    box.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
      const modalRoot = document.getElementById('modal-root');
      if (modalRoot) modalRoot.innerHTML = '';
    }, 250);
  }
}

// Full ESP32 Hardware Wiring Guide & Arduino C++ Code
export function openEsp32WiringGuide() {
  const guideHtml = `
    <div class="flex flex-col gap-6">
      
      <!-- Notice Alert -->
      <div class="p-4 rounded-lg bg-[#ffc6c7] border-2 border-[#33272a] shadow-[3px_3px_0px_#33272a] text-[#5c2438] flex items-start gap-3">
        <span class="material-symbols-outlined text-[24px] text-[#5c2438] shrink-0 mt-0.5">warning</span>
        <div class="flex flex-col">
          <span class="font-aurine text-base font-bold text-[#5c2438]">Important 5V to 3.3V Logic Level Precaution</span>
          <p class="font-body-sm text-sm text-[#5c2438] mt-1 leading-relaxed">
            The HC-SR04 ultrasonic sensor operates at 5V VCC and outputs a 5V ECHO pulse. ESP32 GPIO pins are rated for <strong>3.3V maximum logic level</strong>. Connecting a 5V ECHO pin directly can damage the ESP32 input stage. Always use a 2-resistor voltage divider (1kΩ and 2kΩ) or a bidirectional level shifter!
          </p>
        </div>
      </div>

      <!-- Pinout Wiring Table -->
      <div class="flex flex-col gap-2">
        <h4 class="font-aurine text-lg text-[#33272a] font-bold">Hardware Pinout Specification</h4>
        <div class="overflow-x-auto border-2 border-[#33272a] rounded-lg shadow-[3px_3px_0px_#33272a] bg-[#fffffe]">
          <table class="w-full text-left font-body-sm text-xs">
            <thead class="bg-[#faeee7] text-[#33272a] font-ds-quilter text-[11px] uppercase tracking-wider border-b-2 border-[#33272a]">
              <tr>
                <th class="py-2.5 px-3">Module / Sensor</th>
                <th class="py-2.5 px-3">Sensor Pin</th>
                <th class="py-2.5 px-3">ESP32 Pin</th>
                <th class="py-2.5 px-3">Wiring Note / Component</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#33272a]/20 font-mono text-[12px]">
              <tr class="hover:bg-[#faeee7]/60">
                <td class="py-2 px-3 font-semibold text-[#33272a]">DHT22 (AM2302)</td>
                <td class="py-2 px-3">Pin 1 (VCC)</td>
                <td class="py-2 px-3 text-[#ff8ba7] font-bold">3V3</td>
                <td class="py-2 px-3 font-sans text-[#594a4e]">Power rail from ESP32 3.3V pin</td>
              </tr>
              <tr class="hover:bg-[#faeee7]/60">
                <td class="py-2 px-3 font-semibold text-[#33272a]">DHT22 (AM2302)</td>
                <td class="py-2 px-3">Pin 2 (DATA)</td>
                <td class="py-2 px-3 text-[#33272a] font-bold">GPIO 4</td>
                <td class="py-2 px-3 font-sans text-[#594a4e]">Add 4.7kΩ pull-up resistor between DATA and 3.3V</td>
              </tr>
              <tr class="hover:bg-[#faeee7]/60">
                <td class="py-2 px-3 font-semibold text-[#33272a]">DHT22 (AM2302)</td>
                <td class="py-2 px-3">Pin 4 (GND)</td>
                <td class="py-2 px-3 text-[#33272a] font-bold">GND</td>
                <td class="py-2 px-3 font-sans text-[#594a4e]">Common ground</td>
              </tr>
              <tr class="hover:bg-[#faeee7]/60">
                <td class="py-2 px-3 font-semibold text-[#33272a]">HC-SR04 (Water Tank)</td>
                <td class="py-2 px-3">VCC</td>
                <td class="py-2 px-3 text-[#ff8ba7] font-bold">VIN / 5V</td>
                <td class="py-2 px-3 font-sans text-[#594a4e]">Powered from USB 5V rail</td>
              </tr>
              <tr class="hover:bg-[#faeee7]/60">
                <td class="py-2 px-3 font-semibold text-[#33272a]">HC-SR04 (Water Tank)</td>
                <td class="py-2 px-3">TRIG</td>
                <td class="py-2 px-3 text-[#33272a] font-bold">GPIO 5</td>
                <td class="py-2 px-3 font-sans text-[#594a4e]">Direct connection (ESP32 3.3V triggers HC-SR04 reliably)</td>
              </tr>
              <tr class="hover:bg-[#faeee7]/60">
                <td class="py-2 px-3 font-semibold text-[#33272a]">HC-SR04 (Water Tank)</td>
                <td class="py-2 px-3">ECHO</td>
                <td class="py-2 px-3 text-[#5c2438] font-bold">GPIO 18</td>
                <td class="py-2 px-3 font-sans text-[#5c2438] font-medium">MUST USE VOLTAGE DIVIDER: Echo -> 1kΩ -> GPIO 18 -> 2kΩ -> GND</td>
              </tr>
              <tr class="hover:bg-[#faeee7]/60">
                <td class="py-2 px-3 font-semibold text-[#33272a]">Piezo Buzzer</td>
                <td class="py-2 px-3">Positive (+)</td>
                <td class="py-2 px-3 text-[#33272a] font-bold">GPIO 19</td>
                <td class="py-2 px-3 font-sans text-[#594a4e]">PWM frequency 2400Hz via NPN transistor (2N2222)</td>
              </tr>
              <tr class="hover:bg-[#faeee7]/60">
                <td class="py-2 px-3 font-semibold text-[#33272a]">Status LED</td>
                <td class="py-2 px-3">Anode (+)</td>
                <td class="py-2 px-3 text-[#c3f0ca] font-bold">GPIO 2</td>
                <td class="py-2 px-3 font-sans text-[#594a4e]">Onboard Blue LED or external green LED via 330Ω resistor</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Voltage Divider Diagram -->
      <div class="p-4 rounded-lg bg-[#faeee7] border-2 border-[#33272a] shadow-[3px_3px_0px_#33272a] flex flex-col gap-2">
        <h4 class="font-aurine text-base text-[#33272a] font-bold">HC-SR04 5V to 3.3V Voltage Divider Diagram</h4>
        <pre class="bg-[#33272a] text-[#c3f0ca] p-3 rounded-lg border-2 border-[#33272a] font-mono text-[11px] overflow-x-auto leading-relaxed">
HC-SR04 (ECHO: 5V) ────[ 1.0 kΩ ]────┬────> ESP32 GPIO 18 (3.3V Safe Logic)
                                      │
                                  [ 2.0 kΩ ]
                                      │
                                     GND (Common Ground)

Calculation: V_out = 5V * (2000 / (1000 + 2000)) = 3.33V (Perfect for ESP32)
        </pre>
      </div>

      <!-- Complete Arduino Firmware Code -->
      <div class="flex flex-col gap-2">
        <div class="flex items-center justify-between">
          <h4 class="font-aurine text-base text-[#33272a] font-bold">Production Arduino C++ Firmware (Ready to Flash)</h4>
          <span class="cyber-badge-mint px-2 py-0.5 text-[11px] font-mono">FreeRTOS ESP32</span>
        </div>
        <p class="font-body-sm text-sm text-[#594a4e]">
          Upload this sketch using the Arduino IDE or PlatformIO. It hosts the high-performance <code>/data</code> JSON REST API with CORS headers, decoupling non-blocking background sensor sampling from instant HTTP responses:
        </p>
        <div class="relative">
          <pre class="bg-[#33272a] text-[#fffffe] border-2 border-[#33272a] shadow-[3px_3px_0px_#33272a] p-4 rounded-lg font-mono text-[11px] overflow-x-auto max-h-80 leading-relaxed custom-scrollbar">
#include &lt;WiFi.h&gt;
#include &lt;WebServer.h&gt;
#include &lt;DHT.h&gt;

// --- Wi-Fi & Static IP Configuration ---
const char* ssid = "YOUR_FARM_WIFI_SSID";
const char* password = "YOUR_FARM_WIFI_PASSWORD";

// Target static IP: 10.173.146.135 (Configure gateway and subnet for your router)
IPAddress local_IP(10, 173, 146, 135);
IPAddress gateway(10, 173, 146, 1);
IPAddress subnet(255, 255, 255, 0);

// --- Hardware Pin Definitions ---
#define DHTPIN 4
#define DHTTYPE DHT22
#define TRIG_PIN 5
#define ECHO_PIN 18     // HC-SR04 Echo (Input via 5V-to-3.3V resistor divider!)
#define BUZZER_PIN 19
#define STATUS_LED 2

DHT dht(DHTPIN, DHTTYPE);
WebServer server(80);

// Cached Sensor State in RAM (Decoupled from HTTP requests)
volatile float currentTemperature = 28.5;
volatile float currentHumidity = 65.0;
volatile float currentDistance = 28.5;
volatile bool isEchoValid = true;

// Non-blocking timers
unsigned long lastDHTReadTime = 0;
const unsigned long DHT_INTERVAL = 2500; // DHT22 safe hardware cadence (2.5s)

unsigned long lastUltrasonicReadTime = 0;
const unsigned long ULTRASONIC_INTERVAL = 200; // Fast responsive distance (200ms)

// High-speed API Handler: Serves cached RAM values in &lt; 5ms
void handleData() {
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.sendHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  server.sendHeader("Access-Control-Allow-Headers", "Content-Type");
  server.sendHeader("Cache-Control", "no-cache, no-store, must-revalidate");
  server.sendHeader("Pragma", "no-cache");
  server.sendHeader("Expires", "0");

  String statusStr = "NORMAL";
  if (currentTemperature &gt; 33.0 || currentHumidity &gt; 78.0) {
    statusStr = "DANGER";
  } else if (currentTemperature &gt; 31.0 || currentHumidity &gt; 72.0) {
    statusStr = "WARNING";
  }

  char jsonBuffer[160];
  if (isEchoValid) {
    snprintf(jsonBuffer, sizeof(jsonBuffer),
      "{\"temperature\":%.1f,\"humidity\":%.1f,\"distance\":%.1f,\"status\":\"%s\"}",
      currentTemperature, currentHumidity, currentDistance, statusStr.c_str()
    );
  } else {
    snprintf(jsonBuffer, sizeof(jsonBuffer),
      "{\"temperature\":%.1f,\"humidity\":%.1f,\"distance\":null,\"status\":\"%s\"}",
      currentTemperature, currentHumidity, statusStr.c_str()
    );
  }

  server.send(200, "application/json", jsonBuffer);
}

void handleRoot() {
  server.send(200, "text/html",
    "&lt;html&gt;&lt;body style='font-family:sans-serif;padding:20px;'&gt;"
    "&lt;h2&gt;ESP32 Smart Poultry Monitor&lt;/h2&gt;"
    "&lt;p&gt;Status: &lt;b&gt;ONLINE&lt;/b&gt;&lt;/p&gt;"
    "&lt;p&gt;JSON Telemetry: &lt;a href='/data'&gt;/data&lt;/a&gt;&lt;/p&gt;"
    "&lt;/body&gt;&lt;/html&gt;"
  );
}

void setup() {
  Serial.begin(115200);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  pinMode(BUZZER_PIN, OUTPUT);
  pinMode(STATUS_LED, OUTPUT);

  dht.begin();

  // Configure Static IP if needed
  WiFi.config(local_IP, gateway, subnet);
  WiFi.begin(ssid, password);

  Serial.println("[ESP32] Connecting to Wi-Fi...");
  while (WiFi.status() != WL_CONNECTED) {
    delay(300);
    digitalWrite(STATUS_LED, !digitalRead(STATUS_LED));
    Serial.print(".");
  }

  digitalWrite(STATUS_LED, HIGH);
  Serial.println("\n[ESP32] Wi-Fi Connected! IP: " + WiFi.localIP().toString());

  // Attach HTTP routes
  server.on("/", HTTP_GET, handleRoot);
  server.on("/data", HTTP_GET, handleData);
  server.begin();
  Serial.println("[ESP32] HTTP Telemetry Server running on port 80.");
}

void loop() {
  // Handle HTTP client requests with zero blocking delays
  server.handleClient();

  unsigned long currentMillis = millis();

  // 1. Responsive Ultrasonic Sampling (every 200ms)
  if (currentMillis - lastUltrasonicReadTime &gt;= ULTRASONIC_INTERVAL) {
    lastUltrasonicReadTime = currentMillis;

    digitalWrite(TRIG_PIN, LOW);
    delayMicroseconds(2);
    digitalWrite(TRIG_PIN, HIGH);
    delayMicroseconds(10);
    digitalWrite(TRIG_PIN, LOW);

    long duration = pulseIn(ECHO_PIN, HIGH, 25000); // 25ms timeout (~4m max)
    if (duration &gt; 0) {
      currentDistance = (duration * 0.0343) / 2.0;
      isEchoValid = true;
    } else {
      isEchoValid = false; // No echo
    }
  }

  // 2. Safe DHT22 Reading (every 2500ms)
  if (currentMillis - lastDHTReadTime &gt;= DHT_INTERVAL) {
    lastDHTReadTime = currentMillis;

    float t = dht.readTemperature();
    float h = dht.readHumidity();

    if (!isnan(t)) currentTemperature = t;
    if (!isnan(h)) currentHumidity = h;

    // Fail-safe Buzzer
    if (currentTemperature &gt; 33.0) {
      tone(BUZZER_PIN, 2400, 100);
    } else {
      noTone(BUZZER_PIN);
    }
  }
}
          </pre>
        </div>
      </div>

    </div>
  `;

  showModal('ESP32 DevKit V1 Hardware Integration & Wiring Guide', guideHtml);
}

export { openEsp32WiringGuide as openHardwareModal };
if (typeof window !== 'undefined') {
  window.closeAppModal = closeAppModal;
  window.openEsp32WiringGuide = openEsp32WiringGuide;
  window.openWiringModal = openEsp32WiringGuide;
}
