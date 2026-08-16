/* Fundo topográfico contínuo. Esta animação usa GSAP, sem ScrollTrigger. */
(() => {
  const lines = document.querySelector('.topographic-map__lines');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!lines || reducedMotion || typeof gsap === 'undefined') return;

  const points = gsap.utils.toArray('.map-point');

  gsap.to(lines, {
    x: 38,
    y: 24,
    rotation: .25,
    duration: 20,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });

  gsap.to(points, {
    scale: 1.45,
    opacity: .35,
    boxShadow: '0 0 0 18px rgba(224, 198, 107, 0)',
    duration: 2.8,
    repeat: -1,
    yoyo: true,
    stagger: 1.1,
    ease: 'sine.inOut'
  });
})();