/**
 * Content Script - Runs in the context of the webpage
 * Responsible for extracting text content from the page
 */

// Listen for messages from the popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getText") {
    try {
      const pageText = extractPageText();
      sendResponse({ text: pageText });
    } catch (error) {
      console.error("Error extracting text:", error);
      sendResponse({ text: null, error: error.message });
    }
  }
});

/**
 * Extract visible text from the current webpage
 * Filters out scripts, styles, and hidden elements
 */
function extractPageText() {
  // Remove unwanted elements
  const removeSelectors = [
    "script",
    "style",
    "noscript",
    "nav",
    "header",
    "footer",
    "aside",
    "form",
    "button",
    ".ads",
    ".advertisement",
    ".sidebar",
    ".menu",
    ".navigation",
    ".comments",
  ];

  removeSelectors.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el) => el.remove());
  });

  let text = "";

  // Try common article containers first
  const articleSelectors = [
    "article",
    "main",
    "#content",
    "#main",
    ".content",
    ".post",
    ".article",
    ".entry-content",
    ".post-content",
  ];

  for (let selector of articleSelectors) {
    const element = document.querySelector(selector);
    if (element && element.innerText.length > 200) {
      text = element.innerText;
      break;
    }
  }

  // If no main container found → extract paragraphs
  if (!text) {
    const paragraphs = Array.from(document.querySelectorAll("p"))
      .map((p) => p.innerText)
      .filter((p) => p.length > 50);

    text = paragraphs.join(" ");
  }

  // Clean text
  text = text
    .replace(/\s+/g, " ")
    .replace(/https?:\/\/\S+/g, "")
    .trim();

  // Limit size (important for APIs)
  return text.slice(0, 4000);
}
