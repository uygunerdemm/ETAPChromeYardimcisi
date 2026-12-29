const TITLE = "Metin seçimini aç / kapat";
async function clearBadge(tabId) {
  const target = Number.isInteger(tabId) ? {tabId} : {};
  await chrome.action.setBadgeText({...target, text: ""});
  await chrome.action.setTitle({...target, title: TITLE});
}
async function resetBadges() {
  await clearBadge();
  const tabs = await chrome.tabs.query({});
  await Promise.all(tabs.filter(tab => Number.isInteger(tab.id)).map(tab => clearBadge(tab.id)));
}
async function reloadOnce(details) {
  if (!["install", "update"].includes(details.reason)) return;
  const version = chrome.runtime.getManifest().version;
  const state = await chrome.storage.local.get("reloadVersion");
  await resetBadges();
  if (state.reloadVersion === version) return;
  await chrome.storage.local.set({reloadVersion: version, reloadReason: details.reason, reloadRequestedAt: new Date().toISOString()});
  chrome.runtime.reload();
}
chrome.runtime.onInstalled.addListener(details => {
  reloadOnce(details).catch(async error => {
    console.error("Chrome Metin Seçimi başlangıç:", error);
    await chrome.storage.local.set({initializationError: String(error.message || error)});
  });
});
chrome.runtime.onStartup.addListener(() => {
  resetBadges().catch(error => console.error("Chrome Metin Seçimi başlangıç:", error));
});
chrome.tabs.onUpdated.addListener((tabId, changeInfo) => {
  if (changeInfo.status === "loading") clearBadge(tabId).catch(error => console.warn("Chrome Metin Seçimi işaret:", error));
});
chrome.action.onClicked.addListener(async tab => {
  if (!Number.isInteger(tab.id)) return;
  try {
    await chrome.scripting.executeScript({target: {tabId: tab.id}, files: ["content.js"]});
    await clearBadge(tab.id);
    await chrome.storage.local.remove("lastFailure");
  } catch (error) {
    const message = String(error.message || error);
    console.error("Chrome Metin Seçimi çalıştırma:", message);
    await chrome.storage.local.set({lastFailure: {message, version: chrome.runtime.getManifest().version, time: new Date().toISOString(), tabId: tab.id}});
    await chrome.action.setTitle({tabId: tab.id, title: "Çalıştırılamadı: " + message});
    await chrome.tabs.create({url: chrome.runtime.getURL("tani.html")});
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (sender.id !== chrome.runtime.id || message?.type !== "chrome-metin-secimi-info") return;
  chrome.tabs.create({url: chrome.runtime.getURL("bilgi.html")}).then(
    () => sendResponse({ok: true}),
    () => sendResponse({ok: false})
  );
  return true;
});
