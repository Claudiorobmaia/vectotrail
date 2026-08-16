/* ================================================================
   VECTOTRAIL — JAVASCRIPT
   Controls the menu, mouse effects, counters, and hero layout.
================================================================ */

// MENU LATERAL: abre e fecha ao clicar no botão de três linhas.
const menuButton = document.querySelector('.menu-toggle');
const menuPanel = document.querySelector('.menu-panel');
const menuClose = document.querySelector('.menu-close');
const menuBackdrop = document.querySelector('.menu-backdrop');
function toggleMenu(forceClose = false) {
  const open = forceClose ? false : !menuPanel.classList.contains('open');
  menuButton.classList.toggle('open', open); menuPanel.classList.toggle('open', open);
  menuBackdrop.classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', String(open)); menuPanel.setAttribute('aria-hidden', String(!open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuButton.addEventListener('click', () => toggleMenu());
menuClose.addEventListener('click', () => toggleMenu(true));
menuBackdrop.addEventListener('click', () => toggleMenu(true));
document.querySelectorAll('.menu-panel a').forEach(link => link.addEventListener('click', () => toggleMenu(true)));
// Fecha com a tecla ESC e garante que a pagina sempre carregue com o menu fechado.
document.addEventListener('keydown', event => { if (event.key === 'Escape') toggleMenu(true); });
toggleMenu(true);

// EFEITO DO MOUSE: iluminação suave no fundo e pequeno movimento no celular.
const hero = document.querySelector('.hero'); const phone = document.querySelector('.phone');
hero.addEventListener('mousemove', event => {
  const x = event.clientX / window.innerWidth * 100; const y = event.clientY / window.innerHeight * 100;
  hero.style.setProperty('--mouse-x', `${x}%`); hero.style.setProperty('--mouse-y', `${y}%`);
  if (phone) phone.style.transform = `rotateY(${(x - 50) / 12}deg) rotateX(${(50 - y) / 16}deg)`;
});
hero.addEventListener('mouseleave', () => { if (phone) phone.style.transform = 'rotateY(0) rotateX(0)'; });

// ANIMAÇÃO DE ENTRADA DAS SEÇÕES.
const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
}), { threshold: .13 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

// CONTADORES: números sobem quando entram na tela.
const numbers = document.querySelector('.numbers');
const numberObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  document.querySelectorAll('[data-count]').forEach(item => {
    const target = Number(item.dataset.count); let value = 0;
    const timer = setInterval(() => { value = Math.min(target, value + Math.max(1, Math.ceil(target / 40))); item.textContent = value; if (value >= target) clearInterval(timer); }, 28);
  }); numberObserver.disconnect();
}), { threshold: .45 });
numberObserver.observe(numbers);



document.querySelector('#year').textContent = new Date().getFullYear();

// POSIÇÃO DO MOCKUP DO HERO
// No celular fica depois do título.
// No computador volta para o lado direito.

const heroContent = document.querySelector(".hero-content");
const heroText = document.querySelector(".hero-text");
const heroTitle = document.querySelector(".hero-text h1");
const heroPhone = document.querySelector(".hero-content .phone-wrap");

function posicionarMockupHero() {
  if (!heroContent || !heroText || !heroTitle || !heroPhone) return;

  if (window.innerWidth <= 820) {
    // Coloca o celular imediatamente depois do título.
    heroTitle.insertAdjacentElement("afterend", heroPhone);
  } else {
    // Devolve o celular para o lado direito no computador.
    heroContent.appendChild(heroPhone);
  }
}

posicionarMockupHero();

window.addEventListener("resize", posicionarMockupHero);
