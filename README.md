# AI Prompt Runner

A Chrome Extension that lets you instantly run customized AI prompts on any highlighted text across the web using Groq's high-speed inference API.

## Features

- **Blazing Fast**: Uses Groq's Llama 3.3 70B model for near-instant AI responses.
- **Universal Shortcut**: Highlight text on any website and press `Ctrl+Shift+Y` to trigger the AI.
- **Customizable Prompts**: Define exactly how the AI should respond (e.g., "Summarize this in 3 bullets", "Explain this like I'm 5", "Translate this to Spanish").
- **Seamless UI**: Responses appear in a sleek, non-intrusive floating dark-mode overlay directly on the webpage you're currently reading.
- **Privacy First**: Your API key is stored locally in your browser's secure synced storage (`chrome.storage.sync`) and is never sent anywhere except directly to Groq.

## Installation

Because this extension is not published on the Chrome Web Store, you need to install it in "Developer Mode".

1. Download or clone this repository to your local computer.
2. Open Google Chrome and navigate to `chrome://extensions/`
3. In the top right corner, turn on the **Developer mode** toggle switch.
4. Click the **Load unpacked** button in the top left corner.
5. Select the folder containing `manifest.json`.
6. (Optional) Click the puzzle piece icon 🧩 in Chrome's toolbar and "Pin" the extension for easy access.

## Setup

Before you use the extension, you need to add your free Groq API key:

1. Go to [console.groq.com/keys](https://console.groq.com/keys) and create a new API Key.
2. Click the AI Prompt Runner extension icon in your Chrome toolbar.
3. Paste your Groq API key into the input field.
4. (Optional) Customize the default Prompt Template.
5. Click **Save Settings**.

## Usage

1. Navigate to any website.
2. Highlight a paragraph of text.
3. Press **`Ctrl+Shift+Y`** on your keyboard.
4. The AI's response will appear in a floating overlay in the bottom right corner of your screen. 
5. Click the "✕" button to close it, or simply wait 30 seconds for it to auto-dismiss.

## Project Architecture

This extension uses Chrome's **Manifest V3** architecture.

- **`manifest.json`**: Defines permissions (`activeTab`, `scripting`, `storage`) and registers the keyboard shortcut.
- **`background.js`**: A Service Worker that listens for the keyboard shortcut. It uses `chrome.scripting.executeScript` to extract highlighted text from the active tab and to inject the custom UI overlay displaying the AI result.
- **`popup.html` / `popup.js` / `style.css`**: The settings menu where users save their API key and Prompt Template to Chrome's local storage.

## Troubleshooting

- **"Invalid API Key" Error**: Ensure you didn't accidentally copy leading or trailing spaces into the API key field in the settings popup. Try generating a fresh key from Groq.
- **Shortcut Does Nothing**: Go to `chrome://extensions/shortcuts` and ensure `Ctrl+Shift+Y` is bound correctly and isn't conflicting with another extension.
- **Extension Doesn't Work on Certain Pages**: Chrome extensions cannot run on Chrome Web Store pages, `chrome://` settings pages, or empty new tabs for security reasons.

## License

MIT License
