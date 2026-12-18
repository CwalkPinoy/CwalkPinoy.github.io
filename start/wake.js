let wakeLock = null;

// Function to request the screen wake lock
const requestWakeLock = async () => {
  // Check if the browser supports the Screen Wake Lock API
  if ('wakeLock' in navigator) {
    try {
      wakeLock = await navigator.wakeLock.request('screen');
      console.log('Screen Wake Lock is active.');

      // Listen for when the system or browser releases the lock
      wakeLock.addEventListener('release', () => {
        console.log('Screen Wake Lock was released.');
      });
    } catch (err) {
      // Often fails if battery is too low or user hasn't interacted with the page yet
      console.error(`Wake Lock failed: ${err.name}, ${err.message}`);
    }
  } else {
    console.warn('Screen Wake Lock API is not supported in this browser.');
  }
};

// Re-acquire the wake lock if the user switches back to this tab
document.addEventListener('visibilitychange', async () => {
  if (wakeLock !== null && document.visibilityState === 'visible') {
    await requestWakeLock();
  }
});

// Attempt to activate immediately when the page loads
requestWakeLock();

// Fallback: Also trigger on the first click/tap in case the browser requires user interaction
document.addEventListener('click', () => {
  if (!wakeLock) {
    requestWakeLock();
  }
}, { once: true });
