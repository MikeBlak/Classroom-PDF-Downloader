chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "download") {
        
        // Define the domains we need to successfully download and bypass redirects
        const requiredOrigins = ['*://drive.google.com/*', '*://*.googleusercontent.com/*'];

        // Check if the user has granted these permissions yet
        chrome.permissions.contains({ origins: requiredOrigins }, (hasPermissions) => {
            if (hasPermissions) {
                // If yes, trigger the Save As dialog
                chrome.downloads.download({
                    url: request.url,
                    filename: request.filename,
                    saveAs: true 
                });
            } else {
                // If no, open our custom page to ask for them
                chrome.tabs.create({ url: 'request.html' });
            }
        });
    }
});