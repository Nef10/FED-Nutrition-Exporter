 (function() {

     // Function to extract the ID from the URL
     function extractFedId(url) {
         const match = url.match(/https:\/\/nutrition\.fedfedfed\.com\/#\/chart\/fedfedfed\/(\d+)/);
         return match ? match[1] : null;
     }

     // Function to create the download button
     function createDownloadButton(fedId) {
         const button = document.createElement('button');
         button.id = 'fed-nutrition-download-btn';
         button.innerHTML = '📊 Download FED Nutrition Data';
         button.style.cssText = `
             position: fixed;
             top: 10px;
             right: 10px;
             z-index: 10000;
             background: #007AFF;
             color: white;
             border: none;
             border-radius: 8px;
             padding: 12px 16px;
             font-size: 14px;
             font-weight: 600;
             cursor: pointer;
             box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
             transition: all 0.2s ease;
             font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
         `;

         // Hover effects
         button.onmouseenter = function() {
             this.style.background = '#0056CC';
             this.style.transform = 'translateY(-1px)';
         };

         button.onmouseleave = function() {
             this.style.background = '#007AFF';
             this.style.transform = 'translateY(0)';
         };

         // Click handler
         button.onclick = function() {
             const shortcutUrl = `shortcuts://run-shortcut?name=Download%20FED%20Nutrition%20Data&input=${fedId}`;
             window.open(shortcutUrl, '_blank');
         };

         return button;
     }

     // Function to check if button should be added
     function shouldAddButton() {
         const currentUrl = window.location.href;
         return extractFedId(currentUrl) !== null;
     }

     // Function to add or remove button based on current URL
     function updateButton() {
         const existingButton = document.getElementById('fed-nutrition-download-btn');

         if (shouldAddButton()) {
             const fedId = extractFedId(window.location.href);

             if (!existingButton) {
                 const button = createDownloadButton(fedId);
                 document.body.appendChild(button);
             } else {
                 // Update existing button's click handler with new ID
                 existingButton.onclick = function() {
                     const shortcutUrl = `shortcuts://run-shortcut?name=Download%20FED%20Nutrition%20Data&input=${fedId}`;
                     window.open(shortcutUrl, '_blank');
                 };
             }
         } else if (existingButton) {
             existingButton.remove();
         }
     }

     // Initial check
     updateButton();

     // Listen for URL changes (for single-page applications)
     let lastUrl = window.location.href;
     const observer = new MutationObserver(function() {
         const currentUrl = window.location.href;
         if (currentUrl !== lastUrl) {
             lastUrl = currentUrl;
             updateButton();
         }
     });

     // Start observing changes
     observer.observe(document, {
         childList: true,
         subtree: true
     });

     // Also listen for popstate events (back/forward navigation)
     window.addEventListener('popstate', updateButton);

     // For iframe support - also check parent window URL if in iframe
     if (window !== window.top) {
         try {
             // Try to access parent URL (will fail if cross-origin)
             const parentUrl = window.parent.location.href;
             const parentFedId = extractFedId(parentUrl);

             if (parentFedId && !shouldAddButton()) {
                 const button = createDownloadButton(parentFedId);
                 document.body.appendChild(button);
             }
         } catch (e) {
             // Cross-origin iframe - can't access parent URL
             console.log('FED Nutrition Extension: Cross-origin iframe detected');
         }
     }

     // Clean up on page unload
     window.addEventListener('beforeunload', function() {
         observer.disconnect();
     });

 })();
