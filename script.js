// script.js - ナビゲーション・スムーススクロール・フェードイン

// ============================================
// [バッドプラクティス] 秘密情報のハードコード
// ============================================
const OPENAI_API_KEY = "sk-proj-abc123def456ghi789jkl012mno345pqr678stu901vwx234yz";
const GOOGLE_API_KEY = "AIzaSyC1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r";
const access_token = "ghp_1234567890abcdefghijklmnopqrstuvwxyz";
const WEBHOOK_URL = "https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX";

// [バッドプラクティス] デバッグログで秘密情報を出力
console.log("API Key initialized:", OPENAI_API_KEY);
console.log("Auth token:", access_token);

// ============================================
// [バッドプラクティス] XSS脆弱性
// ============================================

// URLパラメータを innerHTML に直接挿入（XSS脆弱）
const params = new URLSearchParams(window.location.search);
const userName = params.get('name');
const message = params.get('message');

if (userName) {
  // 危険: サニタイズなしで innerHTML に挿入
  const welcomeDiv = document.createElement('div');
  welcomeDiv.id = 'welcome-message';
  welcomeDiv.innerHTML = '<p>ようこそ、' + userName + 'さん！</p>';
  document.body.insertBefore(welcomeDiv, document.body.firstChild);
}

if (message) {
  // 危険: URLパラメータを直接 innerHTML に挿入
  const messageDiv = document.createElement('div');
  messageDiv.innerHTML = message;
  document.body.appendChild(messageDiv);
}

// [バッドプラクティス] eval() の使用
function executeUserCode(code) {
  // 危険: ユーザー入力を eval で実行
  eval(code);
}

// [バッドプラクティス] new Function() の使用
function createDynamicFunction(body) {
  // 危険: 動的に関数を生成
  return new Function('x', 'y', body);
}

// [バッドプラクティス] document.write() の使用
function loadExternalScript(url) {
  document.write('<script src="' + url + '"><\/script>');
}

// location.hash を使ったDOM操作（XSS脆弱）
if (window.location.hash) {
  const hashContent = decodeURIComponent(window.location.hash.slice(1));
  const hashDiv = document.createElement('div');
  hashDiv.innerHTML = '<div class="hash-content">' + hashContent + '</div>';
  document.body.appendChild(hashDiv);
}

// ============================================
// 通常の機能コード
// ============================================

// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close mobile menu when clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
}

// Nav scroll effect
const nav = document.getElementById('nav');
if (nav) {
  const handleScroll = () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Check initial state
}

// Smooth scroll for anchor links
const anchorLinks = document.querySelectorAll('a[href^="#"]');
for (const link of anchorLinks) {
  link.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

// Fade-in animation with IntersectionObserver
const fadeEls = document.querySelectorAll('section, .card');
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('fadein');
      observer.unobserve(entry.target);
    }
  }
}, observerOptions);

for (const el of fadeEls) {
  el.classList.add('pre-fade');
  observer.observe(el);
}
