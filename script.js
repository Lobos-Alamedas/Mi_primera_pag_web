const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero");
  const overHero = window.scrollY < hero.offsetHeight - 82;

  header.style.position = overHero ? "absolute" : "fixed";
  header.style.background = overHero ? "var(--white)" : "rgba(250, 249, 244, 0.96)";
  header.style.boxShadow = overHero ? "none" : "0 1px 18px rgba(21, 23, 19, 0.08)";
}, { passive: true });
