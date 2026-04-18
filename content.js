function addDownloadButtons() {
    const links = document.querySelectorAll('a[href*="drive.google.com"]');

    let authUser = "0"; 
    const authMatch = window.location.href.match(/\/u\/(\d+)\//);
    if (authMatch) {
        authUser = authMatch[1];
    }

    links.forEach(link => {
        if (link.querySelector('.classroom-direct-dl-btn')) {
            return;
        }

        const url = link.href;
        let fileId = null;
        
        const fileDMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
        const openIdMatch = url.match(/id=([a-zA-Z0-9_-]+)/);
        
        if (fileDMatch) {
            fileId = fileDMatch[1];
        } else if (openIdMatch) {
            fileId = openIdMatch[1];
        }

        if (fileId) {
            const downloadUrl = `https://drive.google.com/uc?export=download&id=${fileId}&confirm=t&authuser=${authUser}`;

            let filename = `Classroom_Document_${fileId}.pdf`; 
            
            const ariaLabel = link.getAttribute('aria-label');
            if (ariaLabel) {
                filename = ariaLabel.replace(/Attachment:\s*/i, '').trim();
            } else {
                const cardText = link.innerText.split('\n')[0].trim();
                if (cardText && cardText.length > 1) {
                    filename = cardText;
                }
            }

            if (!filename.toLowerCase().endsWith('.pdf')) {
                filename += '.pdf';
            }

            filename = filename.replace(/[\\/:*?"<>|]/g, '_');

            const downloadBtn = document.createElement('div');
            downloadBtn.innerHTML = '⬇️'; 
            downloadBtn.title = `Download: ${filename}`;
            downloadBtn.className = 'classroom-direct-dl-btn'; 
            
            // Standard Styling
            downloadBtn.style.display = 'inline-flex';
            downloadBtn.style.alignItems = 'center';
            downloadBtn.style.justifyContent = 'center';
            downloadBtn.style.cursor = 'pointer';
            downloadBtn.style.fontSize = '16px';
            downloadBtn.style.background = '#e8eaed'; 
            downloadBtn.style.borderRadius = '50%';
            downloadBtn.style.width = '24px';
            downloadBtn.style.height = '24px';
            downloadBtn.style.marginLeft = '8px';
            downloadBtn.style.zIndex = '9999';
            downloadBtn.style.transition = 'transform 0.1s, background 0.1s';

            // --- THE FIX: FORCE VISIBILITY ---
            // These lines prevent Google's CSS from hiding our button
            downloadBtn.style.setProperty('opacity', '1', 'important');
            downloadBtn.style.setProperty('visibility', 'visible', 'important');
            // ---------------------------------

            downloadBtn.onmouseover = () => {
                downloadBtn.style.transform = 'scale(1.15)';
                downloadBtn.style.background = '#d5d6d8';
            };
            downloadBtn.onmouseout = () => {
                downloadBtn.style.transform = 'scale(1)';
                downloadBtn.style.background = '#e8eaed';
            };

            downloadBtn.addEventListener('click', (e) => {
                e.preventDefault();   
                e.stopPropagation();  
                chrome.runtime.sendMessage({ 
                    action: "download", 
                    url: downloadUrl,
                    filename: filename 
                });
            });

            let injected = false;
            const innerElements = link.querySelectorAll('*');
            
            for (let i = innerElements.length - 1; i >= 0; i--) {
                const el = innerElements[i];
                if (el.textContent.trim().toUpperCase() === 'PDF') {
                    el.parentNode.style.display = 'flex';
                    el.parentNode.style.alignItems = 'center';
                    el.parentNode.insertBefore(downloadBtn, el.nextSibling);
                    injected = true;
                    break;
                }
            }

            if (!injected) {
                downloadBtn.style.position = 'absolute';
                downloadBtn.style.right = '10px';
                downloadBtn.style.bottom = '10px';
                link.style.position = 'relative';
                link.appendChild(downloadBtn);
            }
        }
    });
}

addDownloadButtons();
setInterval(addDownloadButtons, 300);