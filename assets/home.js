// The unenhanced page keeps every section and link in reading order.
const root = document.documentElement;
const theme = document.querySelector('#theme');
const themeColor = document.querySelector('meta[name=theme-color]');

function syncTheme() {
  const dark = root.dataset.theme === 'dark';
  theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  themeColor.content = getComputedStyle(root).getPropertyValue('--paper').trim();
}
syncTheme();
theme.hidden = false;
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  syncTheme();
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});

const menu = document.querySelector('#menu');
const links = document.querySelector('#sections');
const nav = document.querySelector('nav');
const expanded = () => menu.getAttribute('aria-expanded') === 'true';
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menu.hidden = false;
menu.addEventListener('click', () => setMenu(!expanded()));
document.addEventListener('click', event => {
  if (expanded() && !menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (expanded() && !nav.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && expanded()) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(min-width: 52.5em)').addEventListener('change', () => setMenu(false));

// Keep the original link destinations for modified clicks and older browsers.
if (window.HTMLDialogElement?.prototype.showModal) {
  function bindDialog(dialog, triggers, prepare) {
    const close = dialog.querySelector('.icon-button');
    close.hidden = false;
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    for (const trigger of triggers) {
      trigger.setAttribute('aria-haspopup', 'dialog');
      trigger.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        // WebKit needs explicit focus to return to a pointer-activated link.
        trigger.focus({ preventScroll: true });
        prepare?.(trigger);
        dialog.showModal();
        dialog.scrollTop = 0;
      });
    }
  }

  const bio = document.querySelector('#bio');
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-labelledby', 'bio-title');
  document.body.append(dialog);
  dialog.append(bio);
  bindDialog(dialog, document.querySelectorAll('a[href="#bio"]'));
  if (location.hash === '#bio') dialog.showModal();

  const viewer = document.querySelector('#figure-viewer');
  const frame = viewer.querySelector('#figure-image');
  const zoom = viewer.querySelector('[aria-controls="figure-image"]');
  function setZoom(enlarged) {
    frame.classList.toggle('zoomed', enlarged);
    frame.tabIndex = enlarged ? 0 : -1;
    zoom.textContent = enlarged ? 'Zoom out' : 'Zoom in';
  }
  zoom.addEventListener('click', () => {
    const enlarged = !frame.classList.contains('zoomed');
    setZoom(enlarged);
    if (enlarged) frame.focus({ preventScroll: true });
  });
  bindDialog(viewer, document.querySelectorAll('a.artwork'), link => {
    const preview = link.querySelector('img');
    const image = new Image();
    image.alt = '';
    if (preview.naturalWidth) image.style.aspectRatio = preview.naturalWidth + ' / ' + preview.naturalHeight;
    image.onerror = () => { image.onerror = null; image.src = preview.src; };
    image.src = link.href;
    setZoom(false);
    frame.replaceChildren(image);
    viewer.querySelector('#figure-title').textContent = link.dataset.title;
    viewer.querySelector('#figure-caption').textContent = preview.alt;
    viewer.querySelector('a').href = link.href;
  });
}

const topic = document.querySelector('#topic');
if (topic) {
  const papers = [...document.querySelectorAll('.paper')];
  const filter = topic.closest('label');
  filter.hidden = false;
  function filterPapers() {
    filter.classList.toggle('filtered', !!topic.value);
    filter.querySelector('span').textContent = topic.selectedOptions[0].textContent;
    for (const paper of papers) {
      paper.hidden = Boolean(topic.value && topic.value !== paper.dataset.topic);
    }
    const count = papers.filter(paper => !paper.hidden).length;
    document.querySelector('#results').textContent = count + (count === 1 ? ' publication' : ' publications');
  }
  topic.addEventListener('change', filterPapers);
  filterPapers();
}

const copy = document.querySelector('.email button');
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  const status = document.querySelector('.email [role=status]');
  const address = document.querySelector('.email a').textContent;
  let timeout;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address);
      status.textContent = 'Copied';
    } catch {
      status.textContent = 'Select the address to copy it.';
    }
    clearTimeout(timeout);
    timeout = setTimeout(() => { status.textContent = ''; }, 3000);
  });
}

const sections = [...links.querySelectorAll('a')].map(link => ({
  link, target: document.querySelector(link.hash),
}));
const bar = document.querySelector('.masthead');
const progress = document.querySelector('.progress');
let current;
function updatePosition() {
  const max = Math.max(1, root.scrollHeight - innerHeight);
  const threshold = bar.offsetHeight + Math.min(innerHeight * .22, 160);
  const active = sections.filter(item => item.target.getBoundingClientRect().top <= threshold);
  let next = active.at(-1) || sections[0];
  if (scrollY >= max - 2) {
    // Several short sections can share the same final scroll position.
    next = sections.find(item => item.link.hash === location.hash &&
      item.target.getBoundingClientRect().top >= bar.offsetHeight - 2) || sections.at(-1);
  }
  if (current !== next) {
    current?.link.removeAttribute('aria-current');
    next.link.setAttribute('aria-current', 'location');
    current = next;
  }
  progress.style.transform = 'scaleX(' + Math.max(0, Math.min(1, scrollY / max)) + ')';
}
updatePosition();
window.addEventListener('scroll', updatePosition, { passive: true });
window.addEventListener('resize', updatePosition);
window.addEventListener('hashchange', updatePosition);
new ResizeObserver(updatePosition).observe(document.body);
