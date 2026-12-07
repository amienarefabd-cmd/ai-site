const btn = document.querySelector('.menu-btn');
const menu = document.querySelector('.nav ul');
if (btn) btn.addEventListener('click', () => menu.classList.toggle('open'));
const here = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav ul a').forEach(a => {
  if (a.getAttribute('href') === here) a.classList.add('active');
});
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
}, { threshold: 0.15 });
document.querySelectorAll('.t-item').forEach(el => io.observe(el));
document.querySelectorAll('.acc button').forEach(b => {
  b.addEventListener('click', () => b.parentElement.classList.toggle('open'));
});
const toTop = document.querySelector('.to-top');
if (toTop) {
  window.addEventListener('scroll', () => { toTop.style.display = scrollY > 400 ? 'block' : 'none'; });
  toTop.addEventListener('click', () => scrollTo({ top: 0 }));
}
const quizBtn = document.getElementById('quiz-check');
if (quizBtn) {
  quizBtn.addEventListener('click', () => {
    let score = 0;
    const qs = document.querySelectorAll('.q');
    qs.forEach(q => {
      q.querySelectorAll('label').forEach(l => l.classList.remove('correct', 'wrong'));
      const chosen = q.querySelector('input:checked');
      const right = q.querySelector('input[data-ok]');
      right.parentElement.classList.add('correct');
      if (chosen) {
        if (chosen === right) score++;
        else chosen.parentElement.classList.add('wrong');
      }
    });
    document.getElementById('quiz-result').textContent =
      `نتيجتك: ${score} من ${qs.length} ` + (score === qs.length ? '— ممتاز! 🎉' : '— راجع الإجابات المظللة بالأخضر');
  });
}
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();
