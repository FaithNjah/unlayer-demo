
// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Initializing Unlayer...');
    
    // ==========================================
    // STEP 1: Initialize the Editor
    // ==========================================
    unlayer.init({
        id: 'editor-container',           // Must match the div id in HTML
        projectId: null,                  // Set to null for testing (use your project ID in production)
        displayMode: 'email',             // 'email', 'web', or 'popup'
        appearance: {
            theme: 'modern_light',        // Built-in theme
            panels: {
                tools: {
                    dock: 'left'          // Tools panel on the left
                }
            }
        },
        // Optional: User information
        user: {
            id: 1,
            name: 'Faith',
            email: 'faith@ecomads.com'
        }
    });

    console.log('✅ Unlayer initialized successfully!');

    // ==========================================
    // STEP 2: Get Button References
    // ==========================================
    const saveBtn = document.getElementById('saveBtn');
    const loadBtn = document.getElementById('loadBtn');
    const exportBtn = document.getElementById('exportBtn');
    const clearBtn = document.getElementById('clearBtn');
    const outputDiv = document.getElementById('output');

    // ==========================================
    // STEP 3: Save Design Function
    // ==========================================
    saveBtn.addEventListener('click', function() {
        console.log('💾 Saving design...');
        
        // Call Unlayer's saveDesign method
        unlayer.saveDesign(function(design) {
            console.log('Design data received:', design);
            
            // Save to localStorage for demo purposes
            // In production, you'd send this to your backend API
            localStorage.setItem('unlayerDesign', JSON.stringify(design));
            
            // Show success message
            showMessage('success', '✅ Design saved successfully to localStorage!');
            
            // Optionally display the JSON
            displayOutput('Saved Design JSON', design);
        });
    });

    // ==========================================
    // STEP 4: Load Design Function
    // ==========================================
    loadBtn.addEventListener('click', function() {
        console.log('📂 Loading design...');
        
        // Get saved design from localStorage
        const savedDesign = localStorage.getItem('unlayerDesign');
        
        if (savedDesign) {
            try {
                // Parse the JSON string back to an object
                const design = JSON.parse(savedDesign);
                
                // Load it into the editor
                unlayer.loadDesign(design);
                
                showMessage('success', '✅ Design loaded successfully!');
                console.log('Design loaded:', design);
            } catch (error) {
                showMessage('error', '❌ Error loading design: ' + error.message);
                console.error('Load error:', error);
            }
        } else {
            showMessage('info', 'ℹ️ No saved design found. Create and save a design first!');
        }
    });

    // ==========================================
    // STEP 5: Export HTML Function
    // ==========================================
    exportBtn.addEventListener('click', function() {
        console.log('📤 Exporting HTML...');
        
        // Call Unlayer's exportHtml method
        unlayer.exportHtml(function(data) {
            const { design, html } = data;
            
            console.log('Exported data:', data);
            console.log('Design JSON:', design);
            console.log('HTML:', html);
            
            // Show success message
            showMessage('success', '✅ HTML exported successfully! Check console and output below.');
            
            // Display the HTML in output section
            displayOutput('Exported HTML', html, true);
            
            // In production, you would:
            // 1. Send this HTML to your backend
            // 2. Store in database
            // 3. Send via email service (SendGrid, Mailchimp, etc.)
            
            // Example of sending to backend:
            /*
            fetch('/api/save-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    design: design,
                    html: html 
                })
            })
            .then(response => response.json())
            .then(result => console.log('Saved to backend:', result));
            */
        });
    });

    // ==========================================
    // STEP 6: Clear Storage Function
    // ==========================================
    clearBtn.addEventListener('click', function() {
        if (confirm('Are you sure you want to clear saved designs?')) {
            localStorage.removeItem('unlayerDesign');
            outputDiv.classList.remove('show');
            showMessage('success', '✅ Storage cleared!');
            console.log('🗑️ LocalStorage cleared');
        }
    });

    // ==========================================
    // HELPER FUNCTIONS
    // ==========================================
    
    // Display messages to user
    function showMessage(type, message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = message;
        
        // Insert at top of output section
        outputDiv.innerHTML = '';
        outputDiv.appendChild(messageDiv);
        outputDiv.classList.add('show');
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            messageDiv.remove();
            if (outputDiv.children.length === 0) {
                outputDiv.classList.remove('show');
            }
        }, 5000);
    }
    
    // Display JSON or HTML output
    function displayOutput(title, content, isHtml = false) {
        outputDiv.classList.add('show');
        
        const heading = document.createElement('h3');
        heading.textContent = title;
        
        const pre = document.createElement('pre');
        const code = document.createElement('code');
        
        if (isHtml) {
            // For HTML, show it as text
            code.textContent = content;
        } else {
            // For JSON, pretty print it
            code.textContent = JSON.stringify(content, null, 2);
        }
        
        pre.appendChild(code);
        outputDiv.appendChild(heading);
        outputDiv.appendChild(pre);
    }
    
    console.log('🎉 All event listeners attached!');
});