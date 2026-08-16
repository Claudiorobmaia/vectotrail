gsap.registerPlugin(ScrollTrigger);

const videoPhone = document.querySelector("#video-phone");
const heroSection = document.querySelector(".hero");

if (videoPhone && heroSection) {
  function iniciarVideoScroll() {
    videoPhone.pause();
    videoPhone.currentTime = 0;

    gsap.to(videoPhone, {
      currentTime: videoPhone.duration,
      ease: "none",

      scrollTrigger: {
        trigger: heroSection,

        // Fixa o hero no topo
        start: "top top",

        // Distância da rolagem para reproduzir o vídeo
        end: "+=1200",

        // Mantém a tela inteira parada
        pin: true,
        pinSpacing: true,

        // Faz o scroll controlar o vídeo
        scrub: 1,

        anticipatePin: 1,
        invalidateOnRefresh: true,

        // Linhas de teste
        markers: false,
      }
    });

    ScrollTrigger.refresh();
  }

  if (videoPhone.readyState >= 1) {
    iniciarVideoScroll();
  } else {
    videoPhone.addEventListener(
      "loadedmetadata",
      iniciarVideoScroll,
      { once: true }
    );
  }
}