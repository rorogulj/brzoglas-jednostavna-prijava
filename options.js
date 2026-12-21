const ta = document.getElementById('workers');
const all = document.getElementById('all');
const fs = document.getElementById('fs');
const idle = document.getElementById('idle');
const saved = document.getElementById('saved');

browser.storage.local.get(['workers', 'allWorkers', 'fullscreen', 'idleSeconds']).then((c) => {
  ta.value = (Array.isArray(c.workers) ? c.workers : []).join('\n');
  all.checked = !!c.allWorkers;
  fs.checked = c.fullscreen !== false;
  idle.value = Number(c.idleSeconds) > 0 ? c.idleSeconds : 20;
});

document.getElementById('save').addEventListener('click', async () => {
  const workers = ta.value.split('\n').map((s) => s.trim()).filter(Boolean);
  await browser.storage.local.set({ workers, allWorkers: all.checked, fullscreen: fs.checked, idleSeconds: Math.max(5, Number(idle.value) || 20) });
  saved.textContent = 'Spremljeno';
  setTimeout(() => (saved.textContent = ''), 2000);
});
