# Chrome Extension for Page Summaries Enhanced by AI

https://chrome-extension-hng-frontend.vercel.app/

## My Process

### Phase 1

As usual, I started by trying to get my folder structure right at first, because a good folder structure is the foundation for scalablity and smooth development.

I usually used the tool [for generating my favicon and icons of other sizes](https://realfavicongenerator.net) but later on I went on to read that this kind of project is not a web app and as such, I should use a manifest for pwas and icons for different type of devices and so on. And rather, I should get just three sizes, [96](./icons/icon96.png), [192](./icons/icon192.png), and [512](./icons/icon512.png). And these can be found in teh [icons](./icons/) folder.

All this was done for the [manifest.json](manifest.json). The **manifest.json** is what makes a chrome extension a chrome extension. And this is mainly because there is no way to tell Google Chrome about the application if the manifest.json does not exist.

At the basic level, it must contain

```json
{
  "manifest_version": 3,
  "name": "AI Page Summarizer",
  "version": "1.0.0",
  "description": "An extension that allows users to generate AI summaries",
  "author": "AFOLAYAN Timileyin Israel",
  "icons": {
    "96": "icons/icon96.png",
    "192": "icons/icon192.png",
    "512": "icons/icon512.png"
  },
  "action": {
    "default_popup": "popup/index.html",
    "default_icon": {
      "48": "icons/icon96.png",
      "128": "icons/icon192.png"
    },
    "default_title": "AI summarizer"
  }
}
```

- **"name"**: This is the name of the extension
- **"author"**: This is the name of the author of the extension
- **"manifest_version"**: For the project, we were instructed to use manifest version 3, as that is the standard for modern day development.
- **"description"**:  short decription which must not pass a particular number of characters
- **"version"**: A version of the release that you are developing
- **"icons"**: Icons for your extension which must be in different sizes.
- **"action"**: The action object, which contains the `default_popup` for the location of the [html file](./popup/index.html), the `default_title` and the `default_icons` object

These are the basic essentials.

Later on, I added in permissions, the content script, and the background file. 

```json
{
  // ...... The beginning code that I first wrote.
"permissions": ["activeTab", "storage", "scripting"],

  "background": {
    "service_worker": "background.js"
  },

  "content_scripts": [
    {
      "matches": ["<all_urls>"],
      "js": ["contentScript.js"]
    }
  ],
  "commands": {
    "_execute_action": {
      "suggested_key": {
        "default": "Ctrl+Shift+S",
        "mac": "Command+Shift+S"
      }
    }
  }
}
```

- **"permissions"**: These allow the extensions to use the permissions without asking the user everytime.
- **"commands"**: I created a keyboard shortcut for summarizing on both PC and Mac.
- **"content_scripts"**: It handles the content of the page and how it changes
- **"background"**: It handles the service worker that runs when the extension is loaded to when it ends

And that ended my first phase of development.


### Phase 2

Now I started working of demos for [`index.html`](./popup/index.html), [`style.css`](./popup/style.css), and [`script.js`](./popup/script.js). And this was just a simple page that displays static contet whenever the user clicks generate and then clears when the user clicks clear. 

### Phase 3

I started working on the [`content_script`](./contentScript.js) and [`background.js`](./background.js)

**My old approach and code for `background.js`**

```js
chrome.runtime.onInstalled.addListener(() => {
  chrome.action.setBadgeText({
    text: "OFF",
  });
});

const extensions = "https://developer.chrome.com/docs/extensions";
const webstore = "https://developer.chrome.com/docs/webstore";

chrome.action.onClicked.addListener(async (tab) => {
  if (tab.url.startsWith(extensions) || tab.url.startsWith(webstore)) {
    const prevState = await chrome.action.getBadgeText({ tabId: tab.id });
    const nextState = prevState === "ON" ? "OFF" : "ON";
    await chrome.action.setBadgeText({
      tabId: tab.id,
      text: nextState,
    });

    if (nextState === "ON") {
      await chrome.scripting.insertCSS({
        files: ["popup/style.css"],
        target: { tabId: tab.id },
      });
    } else if (nextState === "OFF") {
      await chrome.scripting.removeCSS({
        files: ["popup/style.css"],
        target: { tabId: tab.id },
      });
    }
  }
});
```

But then I learnt that this was from a tutorial, and that CSS shouldnt be imported from two different places. This approach was only valid if I wanted to change the styling of the tab is user is actually viewing. Otherwise, just importing the index.html alone with actions is enough. 

For the content script, I started with


### Phase 4
Although not hosted here, I had to create a backend proxy server with the little knowledge of backend that I have because if I decided to store the key on the frontend, it could be stolen and is risky for security reasons. The frontend is not supposed to see the API key.