/**
 * Service Worker (Background Script) for Chrome Extension
 * Handles extension lifecycle events
 */

// Listen for extension installation
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === "install") {
    // Optionally open a welcome page or settings
    console.log("Page Summarizer extension installed successfully!");
  }

  if (details.reason === "update") {
    console.log("Page Summarizer extension updated!");
  }
});
