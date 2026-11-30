// =====================================================
// BLOG - vídeos sempre SEM SOM e um vídeo tocando por vez
// =====================================================
const videos = Array.from(document.querySelectorAll('.blog-video'));

videos.forEach((video) => {
  // Começa mudo
  video.muted = true;
  video.volume = 0;

  // Se alguém tentar ligar o som, volta para mudo
  video.addEventListener('volumechange', () => {
    if (!video.muted || video.volume > 0) {
      video.muted = true;
      video.volume = 0;
    }
  });

  // Ao dar play, pausa os outros vídeos da página
  video.addEventListener('play', () => {
    video.muted = true;
    videos.forEach((outro) => {
      if (outro !== video && !outro.paused) outro.pause();
    });
  });
});
