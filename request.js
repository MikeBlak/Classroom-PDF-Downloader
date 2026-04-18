document.getElementById('grantBtn').addEventListener('click', () => {
    // Request the permissions defined in our manifest
    chrome.permissions.request({
        origins: ['*://drive.google.com/*', '*://*.googleusercontent.com/*']
    }, (granted) => {
        if (granted) {
            // Success! Change the UI and close the tab automatically
            const content = document.getElementById('content');
            content.innerHTML = '<h2>✅ Permission Granted!</h2><p>You can close this tab and click the download button in Classroom again.</p>';
            setTimeout(() => window.close(), 3000);
        } else {
            alert('Permission was denied. The direct downloader will not work without it.');
        }
    });
});