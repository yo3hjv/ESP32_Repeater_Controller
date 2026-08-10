/**
 * ESP32 Repeater Controller - System Information
 * Handles fetching and displaying dynamic system information
 */

// Store system information
let systemInfo = {
  callsign: '',
  version: '',
  status: '',
  statusClass: ''
};

// Initialize system info when document is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Fetch system information
  fetchSystemInfo();
  
  // Set up periodic refresh (every 30 seconds)
  setInterval(fetchSystemInfo, 10000);
});

// Function to fetch system information from the server
function fetchSystemInfo() {
  fetch('/api/system-info')
    .then(response => {
      if (!response.ok) {
        throw new Error('Failed to fetch system info');
      }
      return response.json();
    })
    .then(data => {
      // Store the data
      systemInfo = data;
      
      // Update the header elements
      updateHeaderInfo();
    })
    .catch(error => {
      console.error('Error fetching system info:', error);
      
      // If we can't get data from API, try to use default values
      // from language file for callsign
      updateHeaderWithDefaults();
    });
}

// Update header with system information
function updateHeaderInfo() {
  // Update callsign
  const callsignElements = document.querySelectorAll('.lang-callsign');
  callsignElements.forEach(element => {
    element.textContent = systemInfo.callsign || 'YO3HJV';
  });
  
  // Update version
  const versionElements = document.querySelectorAll('.version-display');
  versionElements.forEach(element => {
    element.textContent = systemInfo.version || '2.0.0';
  });
  
  // Update status if available
  if (systemInfo.status && systemInfo.statusClass) {
    const statusRibbon = document.querySelector('.status-ribbon');
    if (statusRibbon) {
      statusRibbon.className = `status-ribbon ${systemInfo.statusClass}`;
      
      const statusText = statusRibbon.querySelector('.lang-status');
      if (statusText) {
        statusText.textContent = systemInfo.status;
      }
    }
  }
}

// Fallback function when API is not available
function updateHeaderWithDefaults() {
  // For callsign, try to use the value from language file
  const callsignElements = document.querySelectorAll('.lang-callsign');
  callsignElements.forEach(element => {
    // If language.js has already set this, don't override
    if (element.textContent === '{CALLSIGN}') {
      element.textContent = 'YO3HJV';
    }
  });
  
  // For version, use a default
  const versionElements = document.querySelectorAll('.version-display');
  versionElements.forEach(element => {
    element.textContent = '2.0.0';
  });
}
