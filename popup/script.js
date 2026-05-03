const btn = document.getElementById("summarize-button");
const loader = document.getElementById("loader");
const output = document.getElementById("output");
const clearBtn = document.getElementById("clearBtn");

btn.addEventListener("click", () => {
  loader.classList.remove("hidden");

  setTimeout(() => {
    loader.classList.add("hidden");
    output.classList.remove("hidden");
    clearBtn.classList.remove("hidden");

    output.innerHTML = "This is the demo of the Summarizer";
  }, 1000);
});

clearBtn.addEventListener("click", () => {
  output.classList.add("hidden");
  clearBtn.classList.add("hidden");
});