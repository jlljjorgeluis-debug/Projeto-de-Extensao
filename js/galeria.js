// =====================================================
// GALERIA DE FOTOS
// Para adicionar uma foto, basta colocar mais uma linha <img>
// dentro de <div id="galeria-grade"> no galeria.html.
// O resto (grade, ampliação, setas, contador) é automático.
// =====================================================
const grade = document.getElementById('galeria-grade');
const fotos = Array.from(grade.querySelectorAll('img'));

const lightbox = document.getElementById('lightbox');
const lbFigura = document.getElementById('lightbox-figura');
const lbImg = document.getElementById('lightbox-img');
const lbLegenda = document.getElementById('lightbox-legenda');
const lbContador = document.getElementById('lightbox-contador');
const btnFechar = document.getElementById('lightbox-fechar');
const btnAnterior = document.getElementById('lightbox-anterior');
const btnProxima = document.getElementById('lightbox-proxima');

let atual = 0;
let botaoOrigem = null;

// ---------- Transforma cada <img> em um botão que amplia a foto ----------
fotos.forEach((foto, i) => {
  if (!foto.hasAttribute('loading')) foto.loading = 'lazy';

  const botao = document.createElement('button');
  botao.type = 'button';
  botao.className = 'galeria-item';
  botao.setAttribute('aria-label', 'Ampliar foto ' + (i + 1) + (foto.alt ? ': ' + foto.alt : ''));

  foto.parentNode.insertBefore(botao, foto);
  botao.appendChild(foto);
  botao.addEventListener('click', () => abrir(i, botao));
});

// Com apenas uma foto, não precisa de setas
if (fotos.length < 2) {
  btnAnterior.hidden = true;
  btnProxima.hidden = true;
}

// ---------- Mostrar, abrir e fechar ----------
function mostrar() {
  const foto = fotos[atual];
  lbImg.src = foto.currentSrc || foto.src;
  lbImg.alt = foto.alt;
  lbLegenda.textContent = foto.alt;
  lbContador.textContent = (atual + 1) + ' / ' + fotos.length;

  // Já carrega a próxima foto para a troca ser rápida
  if (fotos.length > 1) new Image().src = fotos[(atual + 1) % fotos.length].src;
}

function abrir(indice, botao) {
  atual = indice;
  botaoOrigem = botao;
  lightbox.hidden = false;
  document.body.classList.add('lightbox-aberto');
  mostrar();
  btnFechar.focus();
}

function fechar() {
  lightbox.hidden = true;
  document.body.classList.remove('lightbox-aberto');
  lbImg.removeAttribute('src');
  if (botaoOrigem) botaoOrigem.focus();
}

function mudar(direcao) {
  atual = (atual + direcao + fotos.length) % fotos.length;
  mostrar();
}

btnFechar.addEventListener('click', fechar);
btnAnterior.addEventListener('click', () => mudar(-1));
btnProxima.addEventListener('click', () => mudar(1));

// Clicar no fundo escuro também fecha
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox || e.target === lbFigura) fechar();
});

// ---------- Teclado ----------
document.addEventListener('keydown', (e) => {
  if (lightbox.hidden) return;

  if (e.key === 'Escape') fechar();
  if (e.key === 'ArrowLeft') mudar(-1);
  if (e.key === 'ArrowRight') mudar(1);

  // Mantém o foco dentro da foto ampliada ao usar Tab
  if (e.key === 'Tab') {
    const botoes = [btnFechar, btnAnterior, btnProxima].filter(b => !b.hidden);
    const primeiro = botoes[0];
    const ultimo = botoes[botoes.length - 1];
    if (e.shiftKey && document.activeElement === primeiro) {
      e.preventDefault();
      ultimo.focus();
    } else if (!e.shiftKey && document.activeElement === ultimo) {
      e.preventDefault();
      primeiro.focus();
    }
  }
});

// ---------- Arrastar o dedo no celular ----------
let inicioX = 0;
lightbox.addEventListener('touchstart', (e) => { inicioX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener('touchend', (e) => {
  const fimX = e.changedTouches[0].clientX;
  if (inicioX - fimX > 50) mudar(1);
  if (fimX - inicioX > 50) mudar(-1);
});
