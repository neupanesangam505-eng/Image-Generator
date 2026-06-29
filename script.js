const form = document.getElementById('promptForm');
const promptInput = document.getElementById('promptInput');
const generateBtn = document.getElementById('generateBtn');
const resultBox = document.getElementById('resultBox');
const resultActions = document.getElementById('resultActions');
const downloadBtn = document.getElementById('downloadBtn');
const regenerateBtn = document.getElementById('regenerateBtn');
const suggestions = document.getElementById('suggestions');

let lastPrompt = '';

function showPlaceholder() {
    resultBox.innerHTML = `
        <div class="placeholder">
            <svg class="placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                <circle cx="9" cy="9" r="2"></circle>
                <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path>
            </svg>
            <span>Your generated image will appear here</span>
        </div>`;
}

function setLoading(isLoading) {
    generateBtn.disabled = isLoading;
    generateBtn.querySelector('.btn-label').textContent = isLoading ? 'Generating…' : 'Generate';
}

function generateImage(prompt) {
    if (!prompt) {
        promptInput.focus();
        return;
    }

    lastPrompt = prompt;
    setLoading(true);
    resultActions.hidden = true;

    resultBox.innerHTML = `
        <div class="spinner">
            <div class="spinner-ring"></div>
            <span>Generating your masterpiece…</span>
        </div>`;

    const encodedPrompt = encodeURIComponent(prompt);
    // Cache-bust with a seed so "Regenerate" yields a fresh result.
    const seed = Math.floor(Math.random() * 1_000_000);
    const imageUrl = `https://image.pollinations.ai/p/${encodedPrompt}?width=768&height=768&enhance=true&nologo=true&seed=${seed}`;

    const img = new Image();
    img.alt = prompt;
    img.src = imageUrl;

    img.onload = function () {
        resultBox.innerHTML = '';
        resultBox.appendChild(img);
        downloadBtn.href = imageUrl;
        resultActions.hidden = false;
        setLoading(false);
    };

    img.onerror = function () {
        resultBox.innerHTML = '<div class="error">Failed to load image. Please try again.</div>';
        setLoading(false);
    };
}

form.addEventListener('submit', function (e) {
    e.preventDefault();
    generateImage(promptInput.value.trim());
});

regenerateBtn.addEventListener('click', function () {
    if (lastPrompt) generateImage(lastPrompt);
});

suggestions.addEventListener('click', function (e) {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    promptInput.value = chip.textContent.trim();
    generateImage(promptInput.value);
});
