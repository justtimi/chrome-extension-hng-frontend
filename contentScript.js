chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "EXTRACT_CONTENT") {
    const article =
      document.querySelector("article") || document.querySelector("main");

    let text = "";

    if (article) {
      text = article.innerText;
    } else {
      text = document.body?.innerText || "";
    }
    const cleaned = text.replace(/\s+/g, " ").trim().slice(0, 5000);

    sendResponse({ content: cleaned });
  }

  return true;
});
