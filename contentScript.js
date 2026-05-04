console.log("Content script is running");

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "EXTRACT_CONTENT") {
    const pageText = document.body?.innerText || "";
    sendResponse({ content: pageText });
  }

  return true;
});