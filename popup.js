const STORAGE_KEY = "copyHistory";
const listEl = document.getElementById("history-list");
const emptyEl = document.getElementById("empty-state");
const clearBtn = document.getElementById("clear-btn");

function formatTime(ms) {
  const d = new Date(ms);
  const now = new Date();
  const sameDay = d.toDateString() === now.toDateString();
  if (sameDay) {
    return d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  }
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderList(items) {
  listEl.innerHTML = "";
  if (!items || items.length === 0) {
    emptyEl.hidden = false;
    return;
  }
  emptyEl.hidden = true;
  for (const item of items) {
    const li = document.createElement("li");
    li.title = item.text;
    li.innerHTML = `<span class="item-text">${escapeHtml(item.text)}</span> <span class="item-time">${formatTime(item.time)}</span>`;
    listEl.appendChild(li);
  }
}

function loadHistory() {
  chrome.storage.local.get([STORAGE_KEY], (result) => {
    const list = Array.isArray(result[STORAGE_KEY]) ? result[STORAGE_KEY] : [];
    renderList(list);
  });
}

clearBtn.addEventListener("click", () => {
  chrome.storage.local.set({ [STORAGE_KEY]: [] });
  renderList([]);
});

loadHistory();
