const STORAGE_KEY = 'checklist_state';

function toggle(item) {
  item.classList.toggle('checked');
  saveState();
  updateProgress();
}

function updateProgress() {
  const all = document.querySelectorAll('.item');
  const checked = document.querySelectorAll('.item.checked');
  const pct = all.length === 0 ? 0 : (checked.length / all.length) * 100;
  document.getElementById('progress').style.width = pct + '%';
}

function saveState() {
  const items = document.querySelectorAll('.item');
  const state = Array.from(items).map(i => i.classList.contains('checked'));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;
  const state = JSON.parse(raw);
  const items = document.querySelectorAll('.item');
  items.forEach((item, i) => {
    if (state[i]) item.classList.add('checked');
  });
  updateProgress();
}

function resetAll() {
  document.querySelectorAll('.item').forEach(i => i.classList.remove('checked'));
  saveState();
  updateProgress();
}

loadState();
