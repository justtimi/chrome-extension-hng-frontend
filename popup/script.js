const btn = document.getElementById("summarize-button");
const loader = document.getElementById("loader");
const output = document.getElementById("output");
const clearBtn = document.getElementById("clearBtn");

btn.addEventListener("click", async () => {
  loader.classList.remove("hidden");

  output.classList.add("hidden");
  clearBtn.classList.add("hidden");

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  document.getElementById("pageTitle").textContent = tab.title;

  chrome.tabs.sendMessage(tab.id, { action: "EXTRACT_CONTENT" }, (response) => {
    if (chrome.runtime.lastError) {
      console.log("Message error:", chrome.runtime.lastError.message);
      loader.classList.add("hidden");
      output.innerHTML = "Content script not ready. Refresh the page.";
      return;
    }

    if (!response?.content) {
      loader.classList.add("hidden");
      output.innerHTML = "Could not extract content.";
      return;
    }

    chrome.runtime.sendMessage(
      { action: "SUMMARIZE", content: response.content },
      (aiResponse) => {
        loader.classList.add("hidden");

        console.log("Full AI Response Object:", aiResponse);

        if (chrome.runtime.lastError) {
          console.error("Runtime Error:", chrome.runtime.lastError.message);
          output.innerHTML = "Connection lost. Try again.";
          return;
        }

        if (!aiResponse || aiResponse.error) {
          output.innerHTML = `AI failed: ${aiResponse?.error || "Unknown Error"}`;
        } else {
          output.innerHTML = `
  <h3>Summary</h3>

    ${aiResponse.summary}

`;
        }

        output.classList.remove("hidden");
        clearBtn.classList.remove("hidden");
      },
    );
  });
});

clearBtn.addEventListener("click", () => {
  output.innerHTML = "";
  output.classList.add("hidden");

  clearBtn.classList.add("hidden");
});
