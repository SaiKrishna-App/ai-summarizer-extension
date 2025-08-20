const summarizeBtn = document.getElementById('summarizeBtn');
const summaryDiv = document.getElementById('summary');
const statusDiv = document.getElementById('status');
const numSentInput = document.getElementById('numSent');
const copyBtn = document.getElementById('copyBtn');

const s = document.createElement('script');
s.src = 'summarizer.js';
document.head.appendChild(s);

function setStatus(t) { statusDiv.innerText = t; }

summarizeBtn.addEventListener('click', async () => {
  setStatus('Extracting page text...');
  summaryDiv.innerText = '';
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.tabs.sendMessage(tab.id, { action: 'getPageText' }, (resp) => {
    if (!resp || !resp.text) {
      setStatus('Failed to read page text.');
      return;
    }
    setStatus('Summarizing...');
    try {
      const n = Math.max(1, Math.min(10, parseInt(numSentInput.value || '3')));
      const result = window.InBrowserSummarizer.summarizeText(resp.text, n);
      summaryDiv.innerText = result || 'No summary produced.';
      setStatus('Done');
    } catch (err) {
      console.error(err);
      setStatus('Error during summarization');
    }
  });
});

copyBtn.addEventListener('click', async () => {
  const text = summaryDiv.innerText;
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    setStatus('Summary copied to clipboard');
  } catch (e) {
    setStatus('Copy failed');
  }
});