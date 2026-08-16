document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector("#phone-carousel");

  if (!carousel) return;

  // Cada imagem possui as informações dos dois cards laterais.
  const imagens = [
    {
      src: "assets/images/carrossel/tela-01.png",
      alt: "VectoTrail home screen",
      esquerda: {
        icone: "fa-solid fa-microchip",
        titulo: "On-device AI",
        texto: "Smart features processed directly on the device."
      },
      direita: {
        icone: "fa-solid fa-shield-halved",
        titulo: "Protected data",
        texto: "Important information remains under your control."
      }
    },
    {
      src: "assets/images/carrossel/tela-02.png",
      alt: "Map view",
      esquerda: {
        icone: "fa-solid fa-wifi",
        titulo: "Offline maps",
        texto: "Keep working even outside network coverage."
      },
      direita: {
        icone: "fa-solid fa-location-crosshairs",
        titulo: "Field position",
        texto: "View your location directly on the project."
      }
    },
    {
      src: "assets/images/carrossel/tela-03.png",
      alt: "Surveying tools",
      esquerda: {
        icone: "fa-solid fa-ruler-combined",
        titulo: "Precise measurements",
        texto: "Calculate distances and dimensions directly on site."
      },
      direita: {
        icone: "fa-solid fa-compass-drafting",
        titulo: "Technical tools",
        texto: "Surveying tools brought together in a single interface."
      }
    },
    {
      src: "assets/images/carrossel/tela-04.png",
      alt: "Map layers",
      esquerda: {
        icone: "fa-solid fa-layer-group",
        titulo: "Organized layers",
        texto: "Control the elements displayed on the map."
      },
      direita: {
        icone: "fa-solid fa-eye",
        titulo: "Clear view",
        texto: "Display only the information needed for the task."
      }
    },
    {
      src: "assets/images/carrossel/tela-05.png",
      alt: "Area measurement",
      esquerda: {
        icone: "fa-solid fa-draw-polygon",
        titulo: "Area calculation",
        texto: "Measure land and polygons with just a few commands."
      },
      direita: {
        icone: "fa-solid fa-chart-area",
        titulo: "Instant results",
        texto: "Check dimensions while the survey is still in progress."
      }
    },
    {
      src: "assets/images/carrossel/tela-06.png",
      alt: "Georeferenced data",
      esquerda: {
        icone: "fa-solid fa-map-pin",
        titulo: "Georeferenced data",
        texto: "Link information to exact project coordinates."
      },
      direita: {
        icone: "fa-solid fa-database",
        titulo: "Structured records",
        texto: "Keep field data organized and accessible."
      }
    },
    {
      src: "assets/images/carrossel/tela-07.png",
      alt: "Terrain view",
      esquerda: {
        icone: "fa-solid fa-mountain",
        titulo: "Terrain insights",
        texto: "Interpret elevation and site characteristics."
      },
      direita: {
        icone: "fa-solid fa-cube",
        titulo: "Spatial analysis",
        texto: "Understand the site better before making decisions."
      }
    },
    {
      src: "assets/images/carrossel/tela-08.png",
      alt: "GIS tools",
      esquerda: {
        icone: "fa-solid fa-map",
        titulo: "Complete GIS",
        texto: "Advanced spatial tools available in the field."
      },
      direita: {
        icone: "fa-solid fa-bolt",
        titulo: "Faster workflow",
        texto: "Reduce steps between data collection and analysis."
      }
    },
    {
      src: "assets/images/carrossel/tela-09.png",
      alt: "Project information",
      esquerda: {
        icone: "fa-solid fa-folder-open",
        titulo: "Organized projects",
        texto: "Centralize important files and technical information."
      },
      direita: {
        icone: "fa-solid fa-file-lines",
        titulo: "Simplified access",
        texto: "Quickly find the data you need in the field."
      }
    },
    {
      src: "assets/images/carrossel/tela-10.png",
      alt: "VectoTrail app",
      esquerda: {
        icone: "fa-solid fa-mobile-screen-button",
        titulo: "Everything on mobile",
        texto: "Your technical workspace in the palm of your hand."
      },
      direita: {
        icone: "fa-solid fa-person-walking",
        titulo: "Field-ready",
        texto: "An experience designed for real-world fieldwork."
      }
    }
  ];

  let indiceAtual = 0;
  let intervaloAutomatico;
  let toqueInicial = 0;

  carousel.innerHTML = `
    <article class="interface-card interface-card-left">
      <div class="interface-card-icon">
        <i class="${imagens[0].esquerda.icone}" aria-hidden="true"></i>
      </div>

      <div>
        <h3>${imagens[0].esquerda.titulo}</h3>
        <p>${imagens[0].esquerda.texto}</p>
      </div>
    </article>

    <button
      class="phone-carousel-arrow phone-carousel-prev"
      type="button"
      aria-label="Previous image"
    >
      &#10094;
    </button>

    <div class="phone-device">
      <div class="phone-speaker"></div>

      <div class="phone-screen">
        ${imagens
          .map(
            (imagem, indice) => `
              <img
                class="phone-slide ${indice === 0 ? "active" : ""}"
                src="${imagem.src}"
                alt="${imagem.alt}"
                draggable="false"
              >
            `
          )
          .join("")}
      </div>
    </div>

    <button
      class="phone-carousel-arrow phone-carousel-next"
      type="button"
      aria-label="Next image"
    >
      &#10095;
    </button>

    <article class="interface-card interface-card-right">
      <div class="interface-card-icon">
        <i class="${imagens[0].direita.icone}" aria-hidden="true"></i>
      </div>

      <div>
        <h3>${imagens[0].direita.titulo}</h3>
        <p>${imagens[0].direita.texto}</p>
      </div>
    </article>

    <div class="phone-carousel-dots">
      ${imagens
        .map(
          (_, indice) => `
            <button
              class="phone-carousel-dot ${indice === 0 ? "active" : ""}"
              type="button"
              data-slide="${indice}"
              aria-label="Show image ${indice + 1}"
            ></button>
          `
        )
        .join("")}
    </div>
  `;

  const slides = carousel.querySelectorAll(".phone-slide");
  const dots = carousel.querySelectorAll(".phone-carousel-dot");
  const botaoAnterior = carousel.querySelector(".phone-carousel-prev");
  const botaoProximo = carousel.querySelector(".phone-carousel-next");
  const tela = carousel.querySelector(".phone-screen");

  const cardEsquerdo = carousel.querySelector(".interface-card-left");
  const cardDireito = carousel.querySelector(".interface-card-right");

  function atualizarCard(card, informacao) {
    card.classList.remove("card-changing");

    // Faz o navegador perceber a remoção da classe antes de adicioná-la.
    void card.offsetWidth;

    card.querySelector("i").className = informacao.icone;
    card.querySelector("h3").textContent = informacao.titulo;
    card.querySelector("p").textContent = informacao.texto;

    card.classList.add("card-changing");
  }

  function mostrarImagem(novoIndice) {
    slides[indiceAtual].classList.remove("active");
    dots[indiceAtual].classList.remove("active");

    indiceAtual = (novoIndice + imagens.length) % imagens.length;

    slides[indiceAtual].classList.add("active");
    dots[indiceAtual].classList.add("active");

    atualizarCard(cardEsquerdo, imagens[indiceAtual].esquerda);
    atualizarCard(cardDireito, imagens[indiceAtual].direita);
  }

  function proximaImagem() {
    mostrarImagem(indiceAtual + 1);
  }

  function imagemAnterior() {
    mostrarImagem(indiceAtual - 1);
  }

  function iniciarAutomatico() {
    pararAutomatico();

    intervaloAutomatico = setInterval(() => {
      proximaImagem();
    }, 4000);
  }

  function pararAutomatico() {
    clearInterval(intervaloAutomatico);
  }

  botaoProximo.addEventListener("click", () => {
    proximaImagem();
    iniciarAutomatico();
  });

  botaoAnterior.addEventListener("click", () => {
    imagemAnterior();
    iniciarAutomatico();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      mostrarImagem(Number(dot.dataset.slide));
      iniciarAutomatico();
    });
  });

  // Arrastar para o lado na tela do celular.
  tela.addEventListener(
    "touchstart",
    (event) => {
      toqueInicial = event.touches[0].clientX;
      pararAutomatico();
    },
    { passive: true }
  );

  tela.addEventListener(
    "touchend",
    (event) => {
      const toqueFinal = event.changedTouches[0].clientX;
      const movimento = toqueInicial - toqueFinal;

      if (Math.abs(movimento) > 50) {
        if (movimento > 0) {
          proximaImagem();
        } else {
          imagemAnterior();
        }
      }

      iniciarAutomatico();
    },
    { passive: true }
  );

  carousel.addEventListener("mouseenter", pararAutomatico);
  carousel.addEventListener("mouseleave", iniciarAutomatico);

  iniciarAutomatico();
});