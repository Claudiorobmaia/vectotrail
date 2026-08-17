gsap.registerPlugin(ScrollTrigger);

const videoPhone = document.querySelector("#video-phone");
const heroSection = document.querySelector(".hero");

if (videoPhone && heroSection) {
  let videoTween;
  let videoLiberado = false;

  videoPhone.muted = true;
  videoPhone.defaultMuted = true;
  videoPhone.playsInline = true;

  function criarAnimacaoScroll() {
    if (!Number.isFinite(videoPhone.duration) || videoPhone.duration <= 0) {
      return;
    }

    if (videoTween) {
      videoTween.scrollTrigger.kill();
      videoTween.kill();
    }

    videoPhone.pause();
    videoPhone.currentTime = 0.01;

    videoTween = gsap.to(videoPhone, {
      currentTime: Math.max(0.01, videoPhone.duration - 0.01),
      ease: "none",

      scrollTrigger: {
        trigger: heroSection,
        start: "top top",
        end: "+=1200",
        pin: true,
        pinSpacing: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });

    ScrollTrigger.refresh();
  }

  async function liberarVideoSafari() {
    if (videoLiberado) return;

    try {
      await videoPhone.play();
      videoPhone.pause();
      videoLiberado = true;
      criarAnimacaoScroll();
    } catch (erro) {
      console.warn("O Safari ainda não liberou o vídeo:", erro);
    }
  }

  function prepararVideo() {
    criarAnimacaoScroll();

    // Safari aceita melhor o controle após play() e pause().
    liberarVideoSafari();
  }

  if (videoPhone.readyState >= 1) {
    prepararVideo();
  } else {
    videoPhone.addEventListener("loadedmetadata", prepararVideo, {
      once: true
    });
  }

  // Segurança adicional para iPhone/iPad.
  document.addEventListener("touchstart", liberarVideoSafari, {
    once: true,
    passive: true
  });

  document.addEventListener("pointerdown", liberarVideoSafari, {
    once: true,
    passive: true
  });

  window.addEventListener("pageshow", () => {
    ScrollTrigger.refresh();
  });
}