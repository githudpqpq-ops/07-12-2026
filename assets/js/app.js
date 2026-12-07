(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Открыть меню');
    }));
  }
  const boxes = [...document.querySelectorAll('.check-list input[type="checkbox"]')];
  const count = document.getElementById('progress-count');
  const bar = document.getElementById('progress-bar');
  const reset = document.getElementById('reset-checks');
  const storageKey = 'webdeploy-lab-checks-v1';
  const render = () => {
    const done = boxes.filter(box => box.checked).length;
    if (count) count.textContent = String(done);
    if (bar) bar.style.width = boxes.length ? (done / boxes.length * 100) + '%' : '0%';
  };
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) || '[]');
    boxes.forEach((box, index) => { box.checked = saved[index] === true; });
  } catch (_) { /* Storage may be unavailable; checklist still works in memory. */ }
  boxes.forEach(box => box.addEventListener('change', () => {
    try { sessionStorage.setItem(storageKey, JSON.stringify(boxes.map(item => item.checked))); } catch (_) {}
    render();
  }));
  if (reset) reset.addEventListener('click', () => {
    boxes.forEach(box => { box.checked = false; });
    try { sessionStorage.removeItem(storageKey); } catch (_) {}
    render();
  });
  render();
})();