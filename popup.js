// Element references
const summarizeBtn = document.getElementById("summarizeBtn");
const loadingIndicator = document.getElementById("loadingIndicator");
const errorMessage = document.getElementById("errorMessage");
const resultContainer = document.getElementById("resultContainer");
const summaryText = document.getElementById("summaryText");
const copyBtn = document.getElementById("copyBtn");
const newSummaryBtn = document.getElementById("newSummaryBtn");
const btnText = document.getElementById("btnText");
const placeholderContainer = document.getElementById("placeholder");

// API Configuration
const SUMMARIZER_API =
  "https://api-inference.huggingface.co/models/facebook/bart-large-cnn";
const HF_API_KEY = "YOUR_HUGGINGFACE_API_KEY"; // User needs to replace this

// Initialize event listeners
document.addEventListener("DOMContentLoaded", () => {
  summarizeBtn.addEventListener("click", handleSummarize);
  copyBtn.addEventListener("click", handleCopyToClipboard);
  newSummaryBtn.addEventListener("click", resetUI);
});

/**
 * Main handler for summarize button click
 */
async function handleSummarize() {
  try {
    hideAll();
    showLoading();
    summarizeBtn.disabled = true;

    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });

    if (!tab) {
      throw new Error("No active tab found");
    }

    const pageText = await getPageText(tab.id);

    if (!pageText || pageText.trim().length === 0) {
      throw new Error("Could not extract text from this page");
    }

    const limitedText = pageText.substring(0, 3000);

    const summary = await getSummaryFromAPI(limitedText);

    // ✨ Convert summary into bullet points
    const cleanSummary = formatSummary(summary);

    hideLoading();
    displaySummary(cleanSummary);

    summarizeBtn.disabled = false;
  } catch (error) {
    hideLoading();
    showError(error.message);
    summarizeBtn.disabled = false;
  }
}
/**
 * Extract text from the current page using content script
 */
async function getPageText(tabId) {
  // Inject content script first
  await chrome.scripting.executeScript({
    target: { tabId: tabId },
    files: ["content.js"],
  });

  return new Promise((resolve, reject) => {
    chrome.tabs.sendMessage(tabId, { action: "getText" }, (response) => {
      if (chrome.runtime.lastError) {
        reject(new Error(chrome.runtime.lastError.message));
        return;
      }

      if (!response || !response.text) {
        reject(new Error("No text content found"));
        return;
      }

      resolve(response.text);
    });
  });
}
/**
 * Call the summarization API
 */
async function getSummaryFromAPI(text) {
  // Check for API key
  if (HF_API_KEY === "YOUR_HUGGINGFACE_API_KEY") {
    // Fallback to a simple local summarization if API key not set
    return generateLocalSummary(text);
  }

  try {
    const response = await fetch(SUMMARIZER_API, {
      headers: {
        Authorization: `Bearer ${HF_API_KEY}`,
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({
        inputs: text,
        parameters: {
          min_length: 50,
          max_length: 150,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }

    const data = await response.json();

    if (data[0] && data[0].summary_text) {
      return data[0].summary_text;
    } else {
      throw new Error("Invalid API response");
    }
  } catch (error) {
    console.error("API Error:", error);
    // Fallback to local summarization
    return generateLocalSummary(text);
  }
}

/**
 * Local simple summarization (fallback when API is not available)
 * Extracts key sentences based on frequency
 */
function generateLocalSummary(text) {
  // Split into sentences
  const sentences = text
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 20);

  if (sentences.length === 0) {
    return "Unable to generate summary from this content.";
  }

  // Calculate sentence scores based on word frequency
  const words = text.toLowerCase().split(/\s+/);
  const wordFreq = {};

  words.forEach((word) => {
    word = word.replace(/[^a-zA-Z0-9]/g, "");
    if (word.length > 3) {
      wordFreq[word] = (wordFreq[word] || 0) + 1;
    }
  });

  const sentenceScores = sentences.map((sentence, index) => {
    const score = sentence
      .toLowerCase()
      .split(/\s+/)
      .reduce((sum, word) => {
        word = word.replace(/[^a-zA-Z0-9]/g, "");
        return sum + (wordFreq[word] || 0);
      }, 0);

    return { sentence: sentence + ".", score, index };
  });

  // Select top sentences
  const summaryLength = Math.max(1, Math.ceil(sentences.length / 2));
  const topSentences = sentenceScores
    .sort((a, b) => b.score - a.score)
    .slice(0, summaryLength)
    .sort((a, b) => a.index - b.index)
    .map((s) => s.sentence)
    .join(" ");

  return topSentences;
}

/**
 * Display the summary in the UI
 */
function displaySummary(summary) {
  summaryText.textContent = summary;
  placeholderContainer.classList.add("hidden");
  resultContainer.classList.remove("hidden");
}

/**
 * Copy summary to clipboard
 */
async function handleCopyToClipboard() {
  const text = summaryText.textContent;

  try {
    await navigator.clipboard.writeText(text);

    // Show success feedback
    const copyIcon = copyBtn.querySelector(".copy-icon");
    const copyText = copyBtn.querySelector(".copy-text");
    const originalIcon = copyIcon.textContent;
    const originalText = copyText.textContent;

    copyIcon.textContent = "✅";
    copyText.textContent = "Copied!";
    copyBtn.classList.add("copied");

    setTimeout(() => {
      copyIcon.textContent = originalIcon;
      copyText.textContent = originalText;
      copyBtn.classList.remove("copied");
    }, 2000);
  } catch (error) {
    console.error("Failed to copy:", error);
  }
}

/**
 * Reset UI to initial state
 */
function resetUI() {
  hideAll();
  summarizeBtn.disabled = false;
  btnText.textContent = "Summarize Page";
}

/**
 * UI helper functions
 */
function showLoading() {
  loadingIndicator.classList.remove("hidden");
}

function hideLoading() {
  loadingIndicator.classList.add("hidden");
}

function showError(message) {
  errorMessage.textContent = "❌ " + message;
  errorMessage.classList.remove("hidden");
}

function hideAll() {
  loadingIndicator.classList.add("hidden");
  errorMessage.classList.add("hidden");
  resultContainer.classList.add("hidden");
  placeholderContainer.classList.remove("hidden");
}

function formatSummary(summary) {
  if (!summary) return "No summary generated.";

  // split into sentences
  const sentences = summary
    .split(/\. |\n/)
    .map((s) => s.trim())
    .filter((s) => s.length > 20)
    .slice(0, 6);

  // convert to bullet list
  return sentences.map((sentence) => `• ${sentence}`).join("\n\n");
}
