chrome.commands.onCommand.addListener(async (command) => {

    if (command === "run_prompt") {

        let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

        // Step 1: Get selected text directly via scripting — no content script needed
        let results;
        try {
            results = await chrome.scripting.executeScript({
                target: { tabId: tab.id },
                func: () => window.getSelection().toString()
            });
        } catch (err) {
            console.error("Cannot access this page:", err.message);
            return;
        }

        const selectedText = results[0]?.result;

        if (!selectedText) {
            console.log("No text selected");
            return;
        }

        // Step 2: Read saved settings
        const stored = await chrome.storage.sync.get(["prompt", "apiKey"]);
        const promptTemplate = stored.prompt || "Summarize this text in 3 bullet points:";
        const apiKey = stored.apiKey;

        if (!apiKey) {
            console.error("No API key saved. Open the extension popup and save your Groq API key.");
            return;
        }

        const prompt = promptTemplate + "\n\n" + selectedText;

        // Step 3: Call Groq API
        try {

            const aiResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + apiKey
                },
                body: JSON.stringify({
                    model: "llama-3.3-70b-versatile",
                    messages: [{ role: "user", content: prompt }]
                })
            });

            if (!aiResponse.ok) {
                const errorText = await aiResponse.text();
                console.error("API request failed:", errorText);
                return;
            }

            const data = await aiResponse.json();

            if (!data.choices || !data.choices.length) {
                console.error("Invalid API response:", data);
                return;
            }

            const result = data.choices[0].message.content;
            console.log("AI Result:", result);

            // Step 4: Show result as an overlay on the page
            await chrome.scripting.executeScript({
                target: { tabId: tab.id },
                func: (text) => {
                    const existing = document.getElementById("ai-result-overlay");
                    if (existing) existing.remove();

                    const overlay = document.createElement("div");
                    overlay.id = "ai-result-overlay";
                    overlay.style.cssText = `
                        position: fixed;
                        bottom: 24px;
                        right: 24px;
                        max-width: 420px;
                        max-height: 60vh;
                        overflow-y: auto;
                        background: #1e1e2e;
                        color: #cdd6f4;
                        padding: 16px 18px;
                        border-radius: 12px;
                        border: 1px solid #45475a;
                        font-family: system-ui, sans-serif;
                        font-size: 14px;
                        line-height: 1.6;
                        z-index: 2147483647;
                        box-shadow: 0 8px 32px rgba(0,0,0,0.5);
                        white-space: pre-wrap;
                    `;

                    const close = document.createElement("button");
                    close.textContent = "✕";
                    close.style.cssText = `
                        float: right;
                        background: none;
                        border: none;
                        color: #cdd6f4;
                        font-size: 16px;
                        cursor: pointer;
                        margin-left: 8px;
                    `;
                    close.onclick = () => overlay.remove();

                    overlay.appendChild(close);
                    overlay.appendChild(document.createTextNode(text));
                    document.body.appendChild(overlay);

                    // Auto-dismiss after 30 seconds
                    setTimeout(() => overlay.remove(), 30000);
                },
                args: [result]
            });

        } catch (error) {
            console.error("API Error:", error);
        }

    }

});
