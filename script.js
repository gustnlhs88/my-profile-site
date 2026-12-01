const root = document.documentElement;

// 테마 토글 (data-theme, localStorage 저장)
document.getElementById('theme-toggle').addEventListener('click', () => {
  const current = root.getAttribute('data-theme') ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const next = current === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// 모바일 사이드바
const body = document.body;
document.getElementById('menu-toggle').addEventListener('click', () => body.classList.toggle('sidebar-open'));
document.getElementById('overlay').addEventListener('click', () => body.classList.remove('sidebar-open'));
document.querySelectorAll('#sidebar a').forEach(a => a.addEventListener('click', () => body.classList.remove('sidebar-open')));

// 스크롤 위치에 맞춰 상단 탭/사이드바 강조
const tabs = document.querySelectorAll('.tab');
const sideLinks = document.querySelectorAll('.side-link');
const sections = document.querySelectorAll('main section[id]');
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const hash = '#' + e.target.id;
    tabs.forEach(t => t.classList.toggle('active', t.getAttribute('href') === hash));
    sideLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === hash));
  });
}, { rootMargin: '-30% 0px -60% 0px' });
sections.forEach(s => spy.observe(s));
