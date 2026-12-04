function skipAd() {
    // Check if the user has enabled or disabled
    chrome.storage.sync.get(['enabled'], (result) => {
        const isEnabled = result.enabled !== false // Default to true

        if (isEnabled) {
            const skipButton = document.querySelector(
                '.ytp-ad-skip-button, .ytp-ad-skip-button-modern, .ytp-skip-ad-button'
            );

            if (skipButton && skipButton.offsetParent !== null) {
                skipButton.click();
            }
        }
    });
}

// Checks for every 500 milliseconds
setInterval(skipAd, 500);