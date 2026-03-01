const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.menu');
const themeToggle = document.querySelector('.theme-toggle');
const body = document.body;
const themeStorageKey = 'alicom-theme';

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    menu.classList.toggle('open');
  });
}

const getPreferredTheme = () => {
  const storedTheme = localStorage.getItem(themeStorageKey);

  if (storedTheme === 'light' || storedTheme === 'dark') {
    return storedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
};

const applyTheme = (theme) => {
  body.setAttribute('data-theme', theme);

  if (themeToggle) {
    themeToggle.textContent = theme === 'light' ? 'Tmavá varianta' : 'Světlá varianta';
  }
};

applyTheme(getPreferredTheme());

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isLight = body.getAttribute('data-theme') === 'light';
    const nextTheme = isLight ? 'dark' : 'light';
    applyTheme(nextTheme);
    localStorage.setItem(themeStorageKey, nextTheme);
  });
}

document.getElementById('year').textContent = new Date().getFullYear();
