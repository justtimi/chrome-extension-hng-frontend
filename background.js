chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "SUMMARIZE") {
    fetch("https://chrome-extension-hng-backend.vercel.app/api/server.js", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ content: request.content }),
    })
      .then((res) => res.json())
      .then((data) => {
        sendResponse({ summary: data.summary });
      })
      .catch((error) => {
        sendResponse({ error: "Failed to summarize" });
      });

    return true;
  }
});
