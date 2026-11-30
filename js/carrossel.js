// =====================================================
// CARROSSEL DA PÁGINA INICIAL
// Para adicionar ou remover fotos, mexa só no HTML:
// o número de slides é contado automaticamente.
// =====================================================
const slides = document.getElementById('slides');
const carrossel = document.getElementById('carrossel');
const total = slides.children.length;
const intervalo = 2500; // tempo entre as fotos (em milissegundos)

let indice = 0;
let timer = null;

slides.style.setProperty('--total', total);

function mostrarSlide() {
  slides.style.transform = `translateX(-${indice * (100 / total)}%)`;
}

function proximo() {
  indice = (indice + 1) % total;
  mostrarSlide();
}

function iniciar() {
  if (total > 1 && !timer) timer = setInterval(proximo, intervalo);
}

function pausar() {
  clearInterval(timer);
  timer = null;
}

// Pausa ao passar o mouse ou tocar na imagem
carrossel.addEventListener('mouseenter', pausar);
carrossel.addEventListener('mouseleave', iniciar);
carrossel.addEventListener('touchstart', pausar, { passive: true });
carrossel.addEventListener('touchend', iniciar);

// Não anima automaticamente para quem pediu menos movimento no sistema
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  iniciar();
}
