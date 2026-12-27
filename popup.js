const openPracticeBtn = document.getElementById("openPractice");
const openMeetBtn = document.getElementById("openMeet");
const pills = Array.from(document.querySelectorAll(".pill"));

openPracticeBtn.addEventListener("click", () => {
  chrome.tabs.create({ url: chrome.runtime.getURL("practice.html") });
});

openMeetBtn.addEventListener("click", () => {
  chrome.tabs.create({ url: "https://meet.google.com/" });
});

function setActivePill(powerId) {
  pills.forEach((pill) => {
    const active = pill.dataset.power === powerId;
    pill.classList.toggle("active", active);
    pill.setAttribute("aria-pressed", String(active));
  });
}

chrome.storage.local.get(["activePowerId"], (res) => {
  setActivePill(res.activePowerId || "optic");
});

pills.forEach((pill) => {
  pill.addEventListener("click", () => {
    const powerId = pill.dataset.power;
    chrome.storage.local.set({ activePowerId: powerId });
    setActivePill(powerId);
  });
});
