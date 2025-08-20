# In-Browser AI Summarizer

A lightweight Chrome extension that summarizes the content of any webpage directly in your browser using an extractive TextRank-style approach.  
No external API calls – everything runs locally in the browser.

---

## 🚀 Features
- Extracts readable text from webpages (`content.js`).
- Summarizes using TF-IDF similarity and sentence scoring (`summarizer.js`).
- Lets you choose the number of sentences in the summary (1–10).
- Simple, responsive popup UI with copy-to-clipboard support.
- Works entirely offline.

---

## 📂 Project Structure
├── manifest.json # Extension manifest (v3)
├── content.js # Extracts main readable text from webpage
├── popup.html # Extension popup interface
├── popup.js # Popup logic (UI, summarization trigger, copy)
├── summarizer.js # Summarization logic (sentence scoring + TextRank-like)
├── styles.css # Basic styling for popup