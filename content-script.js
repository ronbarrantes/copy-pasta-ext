const TOAST_ID = "copy-pasta-toast";
const MAX_TEXT_LENGTH = 120;
const HIDE_DELAY_MS = 2200;

let hideTimeoutId = null;

function clampText(text) {
  const trimmed = text.trim();
  if (trimmed.length <= MAX_TEXT_LENGTH) {
    return trimmed;
  }
  return `${trimmed.slice(0, MAX_TEXT_LENGTH - 3)}...`;
}

function getCopiedText() {
  const selection = document.getSelection();
  if (!selection) {
    return "";
  }
  return selection.toString();
}

function ensureToast() {
  let toast = document.getElementById(TOAST_ID);
  if (toast) {
    return toast;
  }

  toast = document.createElement("div");
  toast.id = TOAST_ID;
  toast.dataset.state = "closed";

  const card = document.createElement("div");
  card.className = "cp-card";
  card.setAttribute("role", "status");
  card.setAttribute("aria-live", "polite");

  const dot = document.createElement("span");
  dot.className = "cp-dot";

  const text = document.createElement("span");
  text.className = "cp-text";

  card.appendChild(dot);
  card.appendChild(text);
  toast.appendChild(card);
  document.documentElement.appendChild(toast);

  return toast;
}

function showToast(message) {
  const toast = ensureToast();
  const textNode = toast.querySelector(".cp-text");
  if (!textNode) {
    return;
  }

  textNode.textContent = message;
  toast.dataset.state = "open";

  if (hideTimeoutId) {
    clearTimeout(hideTimeoutId);
  }

  hideTimeoutId = window.setTimeout(() => {
    toast.dataset.state = "closed";
  }, HIDE_DELAY_MS);
}

document.addEventListener("copy", () => {
  const selectionText = getCopiedText();
  const finalText = selectionText ? clampText(selectionText) : "Item";
  showToast(`${finalText} is on your clipboard`);
});
