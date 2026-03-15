const apiKeyInput = document.getElementById("apiKey");
const promptTextarea = document.getElementById("prompt");
const status = document.getElementById("status");

// Load saved settings
chrome.storage.sync.get(["prompt", "apiKey"], function(result) {
    if (result.prompt) {
        promptTextarea.value = result.prompt;
    }
    if (result.apiKey) {
        apiKeyInput.value = result.apiKey;
    }
});

document.getElementById("save").onclick = function() {

    chrome.storage.sync.set({
        prompt: promptTextarea.value,
        apiKey: apiKeyInput.value.trim()
    }, function() {
        status.textContent = "✅ Settings saved!";
        setTimeout(() => { status.textContent = ""; }, 2000);
    });

};
