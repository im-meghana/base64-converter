// script.js

// -- DOM Elements --
const tabEncode = document.getElementById('tabEncode');
const tabDecode = document.getElementById('tabDecode');
const inputLabel = document.getElementById('inputLabel');
const outputLabel = document.getElementById('outputLabel');
const inputText = document.getElementById('inputText');
const outputText = document.getElementById('outputText');
const errorMsg = document.getElementById('errorMsg');
const btnClear = document.getElementById('btnClear');
const btnCopy = document.getElementById('btnCopy');
const charCount = document.getElementById('charCount');

// Initialize Icons
feather.replace();

// State
let currentMode = 'encode'; // 'encode' or 'decode'

// -- Functions --

// switchMode: Handles UI updates when toggling
function switchMode(mode) {
    currentMode = mode;
    
    if (mode === 'encode') {
        // Active Encode
        tabEncode.className = 'flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 bg-accent text-white shadow-lg';
        tabDecode.className = 'flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 text-slate-400 hover:text-white';
        
        inputLabel.textContent = "Plain Text";
        outputLabel.textContent = "Base64 Result";
        inputText.placeholder = "Type text here to encode...";
    } else {
        // Active Decode
        tabDecode.className = 'flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 bg-accent text-white shadow-lg';
        tabEncode.className = 'flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 text-slate-400 hover:text-white';
        
        inputLabel.textContent = "Base64 Input";
        outputLabel.textContent = "Plain Text Result";
        inputText.placeholder = "Paste Base64 here to decode...";
    }

    processInput();
}

// processInput: Real-time conversion
function processInput() {
    const val = inputText.value;
    errorMsg.classList.add('hidden');
    outputText.value = "";
    
    if (!val) {
        charCount.textContent = "0 chars";
        return;
    }

    try {
        if (currentMode === 'encode') {
            // Encode Logic: UTF-8 safe
            const encoded = btoa(unescape(encodeURIComponent(val)));
            outputText.value = encoded;
        } else {
            // Decode Logic
            const decoded = decodeURIComponent(escape(atob(val)));
            outputText.value = decoded;
        }
    } catch (e) {
        if (currentMode === 'decode') {
            errorMsg.classList.remove('hidden');
        }
    }
    
    charCount.textContent = `${outputText.value.length} chars`;
}

// -- Event Listeners --

tabEncode.addEventListener('click', () => switchMode('encode'));
tabDecode.addEventListener('click', () => switchMode('decode'));

inputText.addEventListener('input', processInput);

btnClear.addEventListener('click', () => {
    inputText.value = '';
    outputText.value = '';
    charCount.textContent = "0 chars";
    errorMsg.classList.add('hidden');
    inputText.focus();
});

btnCopy.addEventListener('click', () => {
    if (!outputText.value) return;
    
    navigator.clipboard.writeText(outputText.value).then(() => {
        btnCopy.innerHTML = `<i data-feather="check" class="w-3 h-3 text-green-400"></i> Copied`;
        feather.replace();
        
        setTimeout(() => {
            btnCopy.innerHTML = `<i data-feather="copy" class="w-3 h-3"></i> Copy`;
            feather.replace();
        }, 1500);
    });
});