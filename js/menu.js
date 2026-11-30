// =====================================================
// MENU MOBILE E CABEÇALHO - usado em todas as páginas
// =====================================================
const botaoMenu = document.getElementById('hamburger');
const menu = document.getElementById('nav');
const cabecalho = document.getElementById('header');

function alternarMenu(abrir) {
  botaoMenu.classList.toggle('open', abrir);
  menu.classList.toggle('open', abrir);
  botaoMenu.setAttribute('aria-expanded', abrir);
}

// Abre e fecha o menu ao clicar no botão
botaoMenu.addEventListener('click', () => {
  alternarMenu(!menu.classList.contains('open'));
});

// Fecha o menu ao clicar em um link
menu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => alternarMenu(false));
});

// Fecha o menu com a tecla Esc
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') alternarMenu(false);
});

// Sombra no cabeçalho ao rolar a página
window.addEventListener('scroll', () => {
  cabecalho.classList.toggle('scrolled', window.scrollY > 30);
});
