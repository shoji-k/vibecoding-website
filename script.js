// script.js - スムーススクロール & フェードイン

// スムーススクロール
const links = document.querySelectorAll('a[href^="#"]');
for (const link of links) {
  link.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

// フェードイン（IntersectionObserver）
const fadeEls = document.querySelectorAll('section, .card');
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('fadein');
      observer.unobserve(entry.target);
    }
  }
}, {
  threshold: 0.1
});
for (const el of fadeEls) {
  el.classList.add('pre-fade');
  observer.observe(el);
}

// CSS for fadein
// .pre-fade { opacity: 0; transform: translateY(24px); transition: opacity 0.4s, transform 0.4s; }
// .fadein { opacity: 1; transform: translateY(0); }
