
/* =====================================
   IBACO — MAIN JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  // Footer year
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  // Mobile navigation
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navItems = document.querySelectorAll(".nav-links a");

  function closeMenu() {
    if (!menuButton || !navLinks) return;

    menuButton.classList.remove("active");
    navLinks.classList.remove("open");

    menuButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }

  if (menuButton && navLinks) {

    menuButton.addEventListener("click", () => {

      const isOpen = navLinks.classList.toggle("open");

      menuButton.classList.toggle("active", isOpen);
      menuButton.setAttribute("aria-expanded", String(isOpen));

      document.body.classList.toggle("menu-open", isOpen);
    });

    navItems.forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) {
        closeMenu();
      }
    });

  }


  // Smooth scrolling using Lenis
  if (
    window.Lenis &&
    window.gsap &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.2
    });

    window.ibacoLenis = lenis;

    lenis.on("scroll", ScrollTriggerUpdate);

    function ScrollTriggerUpdate() {
      if (window.ScrollTrigger) {
        window.ScrollTrigger.update();
      }
    }

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

  }

});
