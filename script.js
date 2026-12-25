const clock = document.getElementById('clock');
function tick() {
  const time = new Intl.DateTimeFormat('vi-VN', {
    hour: '2-digit', minute: '2-digit', timeZone: clock.dataset.zone
  }).format(new Date());
  clock.textContent = `, bây giờ là ${time}`;
}
tick();
setInterval(tick, 15000);
document.getElementById('year').textContent = new Date().getFullYear();

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.1 });
  document.documentElement.classList.add('js');
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Lướt mượt đến từng phần khi bấm liên kết nội bộ
let frame;
const stop = () => cancelAnimationFrame(frame);
['wheel', 'touchstart', 'mousedown', 'keydown'].forEach(type =>
  addEventListener(type, stop, { passive: true }));

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    stop();

    const navHeight = document.querySelector('nav').offsetHeight;
    const max = document.documentElement.scrollHeight - innerHeight;
    const from = scrollY;
    const to = Math.max(0, Math.min(max, target.offsetTop - navHeight));
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 300 : 800;
    let start;

    const step = now => {
      start ??= now;
      const t = Math.min((now - start) / duration, 1);
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      scrollTo(0, from + (to - from) * ease);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    history.pushState(null, '', link.getAttribute('href'));
  });
});
