// Test server request routing in-process without network sockets
import { generateChatResponse, getAiStatus } from './src/services/geminiBackend.js';

console.log('Testing AI Assistant backend routing and responses in-process...');

let passed = 0;

// 1. Status Check
const status = getAiStatus();
if (status && status.model === 'gemini-2.5-flash') {
  console.log('[PASS] getAiStatus() returns correct model configuration');
  passed++;
} else {
  console.error('[FAIL] getAiStatus() failed');
}

// 2. Chat with valid message, missing key
const resMissingKey = await generateChatResponse({
  message: 'How should I ventilate the shed in high humidity?',
  sensorData: {
    temperature: 30.2,
    humidity: 78.5,
    distance: 14.1,
    status: 'WARNING',
    distanceStatus: 'WARNING',
    deviceConnected: true
  }
});

if (resMissingKey.success === false && resMissingKey.error === 'MISSING_API_KEY') {
  console.log('[PASS] Missing API key securely handled with code MISSING_API_KEY');
  passed++;
} else {
  console.error('[FAIL] Expected MISSING_API_KEY error but got:', resMissingKey);
}

// 3. System instruction hardware verification
if (resMissingKey.instructions && resMissingKey.instructions.length >= 3) {
  console.log('[PASS] Clear, multi-step instructions provided for user setup');
  passed++;
} else {
  console.error('[FAIL] Missing instructions in response');
}

console.log(`\nIn-Process Backend Verification: ${passed}/3 checks passed.`);
if (passed === 3) process.exit(0);
else process.exit(1);

