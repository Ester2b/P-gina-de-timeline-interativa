document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.timeline',
      start: 'top 80%',
      end: 'bottom bottom',
      scrub: 1
    }
  });

  document.querySelectorAll('.event').forEach((evento, index) => {
    tl.to(evento, {
      opacity: 1,
      x: 0,
      duration: 0.6,
      ease: 'power3.out',
      delay: index === 0 ? 0 : 0.3 * index
    }, index * 0.3);
  });
});
