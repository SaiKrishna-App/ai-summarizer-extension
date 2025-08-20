// content.js: listens for requests from popup and returns the page's main text

function extractReadableText() {
  const article = document.querySelector('article') || document.querySelector('main');
  let text = '';
  if (article) text = article.innerText;
  else text = document.body.innerText;

  text = text.replace(/\n{2,}/g, '\n').trim();
  return text;
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === 'getPageText') {
    const text = extractReadableText();
    sendResponse({ text });
  }
});