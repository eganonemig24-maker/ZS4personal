import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const OPENING_SKIP_EVENTS = ["pointerdown", "wheel", "touchstart", "keydown"];

let scrollTriggerRegistered = false;

export function getMotionProfile({ reduced, mobile }) {
  if (reduced) return Object.freeze({ opening: false, titleTravel: 0, parallax: 0, stagger: 0 });
  return Object.freeze(mobile
    ? { opening: true, titleTravel: 56, parallax: 4, stagger: 0.09 }
    : { opening: true, titleTravel: 180, parallax: 9, stagger: 0.14 });
}

export function installPortfolioMotion(root) {
  if (!scrollTriggerRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    scrollTriggerRegistered = true;
  }

  const documentElement = document.documentElement;
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const mobile = window.matchMedia?.("(max-width: 900px)").matches ?? false;
  const profile = getMotionProfile({ reduced, mobile });
  const openingOverflow = documentElement.style.overflow;
  const imageListeners = [];
  const skipListeners = [];
  let active = true;
  let openingTimeline;
  let openingActive = false;

  function removeSkipListeners() {
    skipListeners.splice(0).forEach(({ eventName, options }) => {
      window.removeEventListener(eventName, skipOpening, options);
    });
  }

  function restoreScrolling() {
    if (!openingActive) return;
    documentElement.style.overflow = openingOverflow;
    openingActive = false;
  }

  function finishOpening() {
    documentElement.classList.remove("is-opening");
    restoreScrolling();
    removeSkipListeners();
  }

  function skipOpening() {
    openingTimeline?.progress(1);
    finishOpening();
  }

  const context = gsap.context(() => {}, root);
  root.classList.add("motion-ready");

  try {
    context.add(() => {
      if (profile.opening) {
        openingActive = true;
        documentElement.classList.add("is-opening");
        documentElement.style.overflow = "hidden";

        openingTimeline = gsap.timeline({
          defaults: { ease: "power3.out" },
          onComplete: finishOpening,
        });

        openingTimeline
          .set(".opening-curtain", { autoAlpha: 1 })
          .from(".opening-measure", { scaleX: 0, transformOrigin: "left center", duration: 0.3 })
          .from(".hero-kicker", { autoAlpha: 0, y: 18, duration: 0.3 })
          .from(".hero h1", { clipPath: "inset(0 0 100% 0)", yPercent: 30, duration: 0.55 })
          .from(".hero-en", { autoAlpha: 0, y: 22, duration: 0.35 }, "-=0.18")
          .from(".hero-role", { autoAlpha: 0, y: 18, duration: 0.35, stagger: 0.08 }, "-=0.12")
          .from(".hero-actions > *", { autoAlpha: 0, y: 14, duration: 0.3, stagger: 0.08 }, "-=0.1")
          .from(".nav", { autoAlpha: 0, y: -18, duration: 0.3 }, "-=0.08")
          .to(".opening-curtain", { yPercent: -100, duration: 0.55, ease: "power2.inOut" });

        OPENING_SKIP_EVENTS.forEach((eventName) => {
          const options = eventName === "keydown"
            ? { once: true }
            : { once: true, passive: true };
          skipListeners.push({ eventName, options });
          window.addEventListener(eventName, skipOpening, options);
        });
      }

      if (reduced) return;

      root.querySelectorAll('[data-motion="section-title"]').forEach((title) => {
        const section = title.closest("section");
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: title,
            start: "top 82%",
            toggleActions: "play none none none",
          },
        });

        timeline.from(title, {
          autoAlpha: 0,
          x: profile.titleTravel,
          duration: reduced ? 0.25 : 0.85,
          ease: "power3.out",
        });

        section?.querySelectorAll('[data-motion="stagger"]').forEach((group) => {
          timeline.from(Array.from(group.children), {
            autoAlpha: 0,
            y: reduced ? 0 : mobile ? 18 : 28,
            duration: reduced ? 0.2 : 0.55,
            stagger: profile.stagger,
            ease: "power2.out",
          }, ">-0.08");
        });
      });

      root.querySelectorAll('[data-motion="project-media"]').forEach((media) => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: media,
            start: "top 86%",
            toggleActions: "play none none none",
          },
        });

        timeline.from(media, {
          clipPath: reduced ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
          duration: reduced ? 0.2 : 0.8,
          ease: "power2.out",
        });
        timeline.from(media.querySelectorAll("img"), {
          scale: reduced ? 1 : 1.08,
          duration: reduced ? 0.2 : 1,
          ease: "power2.out",
        }, "<");
      });

      if (profile.parallax > 0) {
        root.querySelectorAll('[data-motion="parallax"] img').forEach((image) => {
          gsap.fromTo(image,
            { yPercent: -profile.parallax },
            {
              yPercent: profile.parallax,
              ease: "none",
              scrollTrigger: {
                trigger: image.closest('[data-motion="parallax"]'),
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
        });
      }
    });
  } catch (error) {
    removeSkipListeners();
    documentElement.classList.remove("is-opening");
    restoreScrolling();
    openingTimeline?.kill();
    root.classList.remove("motion-ready");
    context.revert();
    throw error;
  }

  const projectImages = Array.from(root.querySelectorAll('[data-motion="project-media"] img'));
  const imagesReady = Promise.all(projectImages.map((image) => {
    if (image.complete) return Promise.resolve();
    return new Promise((resolve) => {
      let settled = false;
      const settle = () => {
        if (settled) return;
        settled = true;
        image.removeEventListener("load", settle);
        image.removeEventListener("error", settle);
        resolve();
      };
      imageListeners.push({ image, settle });
      image.addEventListener("load", settle, { once: true });
      image.addEventListener("error", settle, { once: true });
    });
  }));
  const fontsReady = document.fonts?.ready ?? Promise.resolve();

  Promise.all([fontsReady, imagesReady]).then(() => {
    if (active) ScrollTrigger.refresh();
  });

  return () => {
    active = false;
    removeSkipListeners();
    imageListeners.splice(0).forEach(({ settle }) => settle());
    documentElement.classList.remove("is-opening");
    restoreScrolling();
    openingTimeline?.kill();
    root.classList.remove("motion-ready");
    context.revert();
  };
}
