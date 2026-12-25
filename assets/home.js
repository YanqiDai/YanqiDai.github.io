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

// A native dialog handles focus, Escape and returning to the biography link.
if (window.HTMLDialogElement?.prototype.showModal) {
  const bio = document.querySelector('#bio');
  const more = document.querySelector('a[href="#bio"]');
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-labelledby', 'bio-title');
  document.body.append(dialog);
  dialog.append(bio);
  const close = bio.querySelector('button');
  close.hidden = false;
  more.setAttribute('aria-haspopup', 'dialog');
  more.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    // WebKit does not always focus a link activated with a pointer.
    more.focus({ preventScroll: true });
    dialog.showModal();
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  if (location.hash === '#bio') dialog.showModal();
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
