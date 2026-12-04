const toggleBtn = document.querySelector("#toggleBtn");

// Load the current state from chrome storage
chrome.storage.sync.get(['enabled'], (result) => {
    const isEnabled = result.enabled !== false;  // Default to true if not set
    updateButton(isEnabled);
});

// When button is clicked, flip the state
toggleBtn.addEventListener('click', () => {
    chrome.storage.sync.get(['enabled'], (result) => {
        const newState = result.enabled !== false ? false : true;
        chrome.storage.sync.set({ enabled: newState }, () => {
            updateButton(newState);
        });
    });
});

// Update the button 
function updateButton(isEnabled) {
    if (isEnabled) {
        toggleBtn.textContent = 'Enabled ✅';
        toggleBtn.className = 'on';
    } 
    else {
        toggleBtn.textContent = 'Disabled ❌';
        toggleBtn.className = 'off';
    }
}