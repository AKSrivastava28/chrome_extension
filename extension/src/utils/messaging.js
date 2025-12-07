/**
 * Send message to background script in a clean way.
 */
export function sendMessageToBackground(type, payload = {}) {
  chrome.runtime.sendMessage({ type, payload });
}

/**
 * Listen for incoming messages from background script.
 */
export function onMessage(callback) {
  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    callback(msg, sender, sendResponse);
  });
}
