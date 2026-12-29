const status = document.getElementById("status");
document.getElementById("settings").addEventListener("click", async () => {
  try {
    await chrome.tabs.create({url: "chrome://extensions/?id=" + chrome.runtime.id});
  } catch {
    status.textContent = "Chrome menüsünden Uzantılar bölümünü aç ve Chrome Metin Seçimi ayarlarına git.";
  }
});
document.getElementById("back").addEventListener("click", async () => {
  try {
    const data = await chrome.storage.local.get("lastFailure");
    const id = data.lastFailure?.tabId;
    if (!Number.isInteger(id)) throw new Error();
    await chrome.tabs.update(id, {active: true});
    const current = await chrome.tabs.getCurrent();
    if (current?.id !== undefined && current.id !== id) await chrome.tabs.remove(current.id);
  } catch {
    status.textContent = "Önceki sekmeye dokunarak sayfana dön. Sayfa kapanmışsa yeniden aç.";
  }
});
