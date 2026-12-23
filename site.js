const nav = document.querySelector('nav');
const menu = document.querySelector('.menu');
const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
const narrow = window.matchMedia('(max-width: 800px)');

function setOpen(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

function resizeMenu() {
  setOpen(false);
  menu.hidden = !narrow.matches;
}

menu.addEventListener('click', event => {
  const opening = !nav.classList.contains('open');
  setOpen(opening);
  if (opening && event.detail === 0) links[0].focus();
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setOpen(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setOpen(false);
    menu.focus();
  }
});
document.querySelector('header').addEventListener('focusout', event => {
  if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
});
narrow.addEventListener('change', resizeMenu);
resizeMenu();

// Near the page end, the final section may be shorter than the viewport.
function updateNavigation() {
  const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const threshold = document.querySelector('header').offsetHeight + 48;
  let current = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= threshold) current = i;
  });
  if (bottom) {
    const target = links.findIndex(link => link.hash === location.hash);
    current = target >= 0 && sections[target].getBoundingClientRect().top >= threshold - 28
      ? target : links.length - 1;
  }
  links.forEach((link, i) => {
    if (i === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
window.addEventListener('hashchange', updateNavigation);
updateNavigation();
