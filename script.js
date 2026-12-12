const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');
const themeLabel = document.querySelector('.theme-label');
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
const progress = document.getElementById('progress');

// تم روشن و تاریک؛ انتخاب کاربر در مرورگر حفظ می‌شود.
const savedTheme = localStorage.getItem('origins-theme');
if (savedTheme === 'light') body.classList.add('light');
function updateThemeButton() {
  const light = body.classList.contains('light');
  themeIcon.textContent = light ? '☾' : '☼';
  themeLabel.textContent = light ? 'تاریکی' : 'روشنایی';
}
updateThemeButton();
themeToggle.addEventListener('click', () => {
  body.classList.toggle('light');
  localStorage.setItem('origins-theme', body.classList.contains('light') ? 'light' : 'dark');
  updateThemeButton();
});

// منوی موبایل
menuToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', nav.classList.contains('open'));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

// نوار پیشرفت اسکرول
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// نمایش تدریجی بخش‌ها هنگام ورود به صفحه
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}

// درخشش ظریف دنبال‌کننده نشانگر در دسکتاپ
const glow = document.querySelector('.cursor-glow');
if (window.matchMedia('(pointer:fine)').matches) {
  window.addEventListener('pointermove', event => {
    glow.style.left = event.clientX + 'px';
    glow.style.top = event.clientY + 'px';
  }, { passive: true });
} else {
  glow.remove();
}

// لینک‌های داخلی با اسکرول نرم و بستن منوی موبایل
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', event => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Spatial memory viewer
const spatialViewer=document.getElementById('spatialViewer');
document.querySelectorAll('.spatial-shot').forEach(card=>card.addEventListener('click',()=>{
 document.getElementById('viewerImage').src=card.querySelector('img').src;
 document.getElementById('viewerLabel').textContent=card.dataset.label;
 spatialViewer.classList.add('open');document.body.style.overflow='hidden';
}));
function closeSpatialViewer(){spatialViewer.classList.remove('open');document.body.style.overflow=''}
document.getElementById('viewerClose').addEventListener('click',closeSpatialViewer);
spatialViewer.addEventListener('click',e=>{if(e.target===spatialViewer)closeSpatialViewer()});
window.addEventListener('keydown',e=>{if(e.key==='Escape')closeSpatialViewer()});
