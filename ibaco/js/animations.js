
/* =====================================
   IBACO — GSAP ANIMATION SYSTEM
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  if (!window.gsap || !window.ScrollTrigger) {
    console.warn("GSAP or ScrollTrigger could not be loaded.");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reduceMotion) {
    document.querySelectorAll(
      ".hero-content > *, .hero-bottom, .story-image, .story-copy, " +
      ".space-heading > *, .space-card, .experience-content, " +
      ".atmosphere-heading, .atmosphere-item, .finale-content > *, " +
      ".finale-bottom"
    ).forEach(element => {
      element.style.opacity = "1";
      element.style.transform = "none";
    });

    return;
  }


  const isMobile = window.matchMedia("(max-width: 760px)").matches;


  /* =====================================
     1. HERO — OPENING SEQUENCE
  ===================================== */

  const heroTimeline = gsap.timeline({
    defaults: {
      ease: "power3.out"
    }
  });

  heroTimeline
    .to(".hero-image img", {
      scale: 1,
      duration: 2.2,
      ease: "power2.out"
    }, 0)

    .to(".hero-eyebrow", {
      opacity: 1,
      y: 0,
      duration: 0.9
    }, 0.55)

    .to(".hero-title", {
      opacity: 1,
      y: 0,
      duration: 1.3
    }, 0.8)

    .to(".hero-description", {
      opacity: 1,
      y: 0,
      duration: 0.9
    }, 1.25)

    .to(".hero-content .outline-button", {
      opacity: 1,
      y: 0,
      duration: 0.8
    }, 1.5)

    .to(".hero-bottom", {
      opacity: 1,
      duration: 1
    }, 1.8);


  // Hero photograph slowly moves while scrolling
  gsap.to(".hero-image img", {
    scale: 1.2,
    yPercent: 10,
    ease: "none",

    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: 1.5
    }
  });


  // Hero content fades as visitor moves away
  gsap.to(".hero-content", {
    opacity: 0,
    y: -60,
    ease: "none",

    scrollTrigger: {
      trigger: ".hero",
      start: "35% top",
      end: "bottom top",
      scrub: 1
    }
  });


  /* =====================================
     2. STORY — IMAGE AND TEXT REVEAL
  ===================================== */

  const storyTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".story",
      start: "top 70%",
      end: "center center",
      toggleActions: "play none none reverse"
    }
  });

  storyTimeline
    .fromTo(".story-image",
      {
        opacity: 0,
        clipPath: "inset(0 0 100% 0)"
      },
      {
        opacity: 1,
        clipPath: "inset(0 0 0% 0)",
        duration: 1.3,
        ease: "power3.inOut"
      }
    )

    .to(".story-copy", {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out"
    }, "-=0.7");


  // Subtle movement inside the story photograph
  gsap.fromTo(".story-image img",
    {
      scale: 1.18
    },
    {
      scale: 1,
      ease: "none",

      scrollTrigger: {
        trigger: ".story-image",
        start: "top bottom",
        end: "bottom top",
        scrub: 1
      }
    }
  );


  /* =====================================
     3. SPACE — GALLERY REVEAL
  ===================================== */

  gsap.to(".space-heading .section-label, .space-heading h2, .space-heading > p", {
    opacity: 1,
    y: 0,
    duration: 1,
    stagger: 0.15,
    ease: "power3.out",

    scrollTrigger: {
      trigger: ".space-heading",
      start: "top 75%",
      toggleActions: "play none none reverse"
    }
  });


  gsap.to(".space-card", {
    opacity: 1,
    y: 0,
    duration: 1.1,
    stagger: 0.2,
    ease: "power3.out",

    scrollTrigger: {
      trigger: ".space-gallery",
      start: "top 75%",
      toggleActions: "play none none reverse"
    }
  });


  // Image depth movement
  gsap.utils.toArray(".space-card-image img").forEach((image, index) => {

    gsap.fromTo(image,
      {
        scale: 1.18
      },
      {
        scale: 1,
        ease: "none",

        scrollTrigger: {
          trigger: image.closest(".space-card"),
          start: "top bottom",
          end: "bottom top",
          scrub: 1.3
        }
      }
    );

  });


  // Gallery progress indicator
  gsap.to(".gallery-progress span", {
    width: "100%",
    ease: "none",

    scrollTrigger: {
      trigger: ".space-gallery",
      start: "top 80%",
      end: "bottom 50%",
      scrub: true
    }
  });


  /* =====================================
     4. EXPERIENCE — CINEMATIC CROSSFADE
  ===================================== */

  const experienceImages = gsap.utils.toArray(".experience-image");

  if (experienceImages.length > 1) {

    if (!isMobile) {

      // Pin the scene and transition between photographs
      const experienceTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".experience-section",
          start: "top top",
          end: "+=220%",
          scrub: 1,
          pin: true,
          anticipatePin: 1
        }
      });

      experienceTimeline
        .to(".experience-content", {
          opacity: 1,
          y: 0,
          duration: 0.5
        }, 0)

        .to(".experience-image-two", {
          opacity: 1,
          duration: 1
        }, 0.7)

        .to(".experience-image-one", {
          opacity: 0,
          duration: 1
        }, 0.7)

        .to(".experience-counter", {
          textContent: "03 — 02",
          duration: 0.1
        }, 0.8)

        .to(".experience-image-three", {
          opacity: 1,
          duration: 1
        }, 1.7)

        .to(".experience-image-two", {
          opacity: 0,
          duration: 1
        }, 1.7)

        .to(".experience-counter", {
          textContent: "03 — 03",
          duration: 0.1
        }, 1.8);

    } else {

      // On mobile, keep the section natural and animate
      // the photographs without pinning.
      gsap.to(".experience-content", {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: ".experience-section",
          start: "top 60%",
          toggleActions: "play none none reverse"
        }
      });

      experienceImages.forEach((image, index) => {
        if (index === 0) return;

        gsap.to(image, {
          opacity: 1,
          scrollTrigger: {
            trigger: ".experience-section",
            start: `${30 + index * 20}% center`,
            end: `${50 + index * 20}% center`,
            scrub: true
          }
        });
      });

    }

  }


  /* =====================================
     5. ATMOSPHERE — EDITORIAL REVEAL
  ===================================== */

  gsap.to(".atmosphere-heading", {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power3.out",

    scrollTrigger: {
      trigger: ".atmosphere-heading",
      start: "top 80%",
      toggleActions: "play none none reverse"
    }
  });


  gsap.to(".atmosphere-item", {
    opacity: 1,
    y: 0,
    duration: 1.2,
    stagger: 0.22,
    ease: "power3.out",

    scrollTrigger: {
      trigger: ".atmosphere-grid",
      start: "top 75%",
      toggleActions: "play none none reverse"
    }
  });


  gsap.utils.toArray(".atmosphere-item img").forEach(image => {

    gsap.fromTo(image,
      {
        scale: 1.15
      },
      {
        scale: 1,
        ease: "none",

        scrollTrigger: {
          trigger: image.closest(".atmosphere-item"),
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      }
    );

  });


  /* =====================================
     6. FINALE — CLOSING SCENE
  ===================================== */

  const finaleTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".finale",
      start: "top 70%",
      toggleActions: "play none none reverse"
    }
  });

  finaleTimeline
    .to(".finale-image img", {
      scale: 1,
      duration: 1.8,
      ease: "power2.out"
    })

    .to(".finale-content > *", {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out"
    }, "-=1.1")

    .to(".finale-bottom", {
      opacity: 1,
      duration: 0.8
    }, "-=0.4");


  // Slow final image movement
  gsap.to(".finale-image img", {
    scale: 1.15,
    yPercent: 8,
    ease: "none",

    scrollTrigger: {
      trigger: ".finale",
      start: "top bottom",
      end: "bottom top",
      scrub: 1.5
    }
  });


  /* =====================================
     7. GLOBAL IMAGE PARALLAX
  ===================================== */

  if (!isMobile) {

    gsap.utils.toArray(
      ".story-image img, .atmosphere-item img"
    ).forEach(image => {

      gsap.to(image, {
        yPercent: -5,
        ease: "none",

        scrollTrigger: {
          trigger: image.closest("figure") || image.closest(".story-image"),
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5
        }
      });

    });

  }


  /* =====================================
     8. REFRESH SCROLLTRIGGER
  ===================================== */

  window.addEventListener("load", () => {
    ScrollTrigger.refresh();
  });

});
