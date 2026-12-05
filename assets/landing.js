/* ChatCart landing: hero sequence, count-ups and the horizontal parcel journey */
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const fmt = new Intl.NumberFormat("en-US");
  const dots = document.querySelector('[data-h="2"]');

  if (reduce || !hasGsap) {
    if (dots) dots.remove();
    return; // Everything is already visible in its final state.
  }

  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  // Smooth scrolling
  if (typeof window.Lenis !== "undefined") {
    const lenis = new window.Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        if (id.length > 1 && document.querySelector(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: 0 }); }
      });
    });
  }

  // Hero: one orchestrated sequence
  const h = (n) => document.querySelector(`[data-h="${n}"]`);
  gsap.set([h(1), h(3), h(4)], { autoAlpha: 0, y: 14 });
  gsap.set(dots, { autoAlpha: 0 });
  gsap.set(h(5), { autoAlpha: 0, x: 140, rotate: 8 });
  gsap.set(h(6), { autoAlpha: 0, scale: 1.6 });

  const tl = gsap.timeline({ delay: 0.15 });
  tl.from(".offer", { autoAlpha: 0, scale: 1.6, rotate: -12, duration: 0.45, ease: "power4.in" })
    .from(".hero h1 .ln", { "--w": 50, autoAlpha: 0, y: 40, duration: 1.1, ease: "power3.out", stagger: 0.12 })
    .from(".hero .subhead, .hero .lede, .hero .cta-row", { autoAlpha: 0, y: 18, duration: 0.7, stagger: 0.08, ease: "power2.out" }, "-=0.6")
    .from(".hphone", { autoAlpha: 0, y: 60, rotate: 10, duration: 0.9, ease: "power3.out" }, "-=0.9")
    .to(h(1), { autoAlpha: 1, y: 0, duration: 0.4 }, "+=0.2")
    .to(dots, { autoAlpha: 1, duration: 0.2 }, "+=0.25")
    .to(dots, { autoAlpha: 0, duration: 0.15, onComplete: () => dots.remove() }, "+=0.7")
    .to(h(3), { autoAlpha: 1, y: 0, duration: 0.4 })
    .to(h(4), { autoAlpha: 1, y: 0, duration: 0.4 }, "+=0.6")
    .to(h(5), { autoAlpha: 1, x: 0, rotate: -5, duration: 0.8, ease: "back.out(1.4)" }, "+=0.35")
    .to(h(6), { autoAlpha: 1, scale: 1, duration: 0.35, ease: "power4.in" }, "+=0.15");

  // Gentle parallax on the hero stage while scrolling away
  gsap.to(".stage", { yPercent: -12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  // Tape bands lean with scroll
  gsap.fromTo(".band.one", { rotate: -5 }, { rotate: -1.5, ease: "none", scrollTrigger: { trigger: ".tapes", start: "top bottom", end: "bottom top", scrub: true } });
  gsap.fromTo(".band.two", { rotate: 4.5 }, { rotate: 1, ease: "none", scrollTrigger: { trigger: ".tapes", start: "top bottom", end: "bottom top", scrub: true } });

  // Receipt count-ups
  document.querySelectorAll("[data-count]").forEach((el) => {
    const end = +el.dataset.count;
    const obj = { v: 0 };
    el.textContent = "0";
    ScrollTrigger.create({
      trigger: ".receipt", start: "top 75%", once: true,
      onEnter: () => gsap.to(obj, { v: end, duration: end > 500 ? 1.6 : 1, ease: "power2.out", onUpdate: () => { el.textContent = fmt.format(Math.round(obj.v)); } })
    });
  });
  gsap.from(".facts li", { autoAlpha: 0, x: -24, stagger: 0.1, duration: 0.6, ease: "power2.out", scrollTrigger: { trigger: ".facts", start: "top 80%" } });

  // Stop animations, shared by desktop (horizontal) and mobile (vertical)
  const gaugeFg = document.getElementById("gauge-fg");
  const gaugeNum = document.getElementById("gauge-num");
  const CIRC = 314.16;
  function stopAnimations(trigger) {
    const stops = gsap.utils.toArray(".stop");
    stops.forEach((stop, i) => {
      const vig = stop.querySelector(".vig");
      gsap.from(vig, { autoAlpha: 0, y: 40, rotate: i % 2 ? 2 : -2, duration: 0.8, ease: "power3.out", scrollTrigger: trigger(stop, "left 85%", "top 80%") });
    });

    const fields = gsap.utils.toArray("[data-fill] dd");
    gsap.from(fields, {
      autoAlpha: 0, x: -12, stagger: 0.18, duration: 0.4, ease: "power2.out",
      onStart: () => fields.forEach((d, i) => setTimeout(() => { d.classList.add("hl"); setTimeout(() => d.classList.remove("hl"), 900); }, i * 180)),
      scrollTrigger: trigger(stops[1], "left 70%", "top 65%")
    });

    const g = { v: 0 };
    gaugeFg.setAttribute("stroke-dashoffset", CIRC);
    gaugeNum.textContent = "0";
    gsap.to(g, {
      v: 71, duration: 1.4, ease: "power3.out",
      onUpdate: () => { gaugeFg.setAttribute("stroke-dashoffset", CIRC * (1 - g.v / 100)); gaugeNum.textContent = Math.round(g.v); },
      scrollTrigger: trigger(stops[2], "left 70%", "top 65%")
    });

    gsap.from(".match", { autoAlpha: 0, scale: 0.9, duration: 0.5, ease: "back.out(2)", scrollTrigger: trigger(stops[3], "left 70%", "top 60%") });

    gsap.timeline({ scrollTrigger: trigger(stops[4], "left 75%", "top 60%") })
      .fromTo(".confirm-btn", { scale: 1 }, { scale: 0.94, duration: 0.12, delay: 0.5 })
      .to(".confirm-btn", { scale: 1, duration: 0.25, ease: "back.out(3)" })
      .fromTo(".confirm-btn .tap", { autoAlpha: 0.9, scale: 0.4 }, { autoAlpha: 0, scale: 2.2, duration: 0.6 }, "<");

    gsap.from(".timeline li", { autoAlpha: 0, x: -16, stagger: 0.25, duration: 0.45, scrollTrigger: trigger(stops[5], "left 85%", "top 65%") });
  }

  const mm = gsap.matchMedia();

  mm.add("(min-width: 821px)", () => {
    const track = document.getElementById("track");
    const fill = document.getElementById("rail-fill");
    const parcel = document.getElementById("parcel");
    const railDots = gsap.utils.toArray("#rail-dots i");
    const distance = () => track.scrollWidth - window.innerWidth;

    const move = gsap.to(track, {
      x: () => -distance(), ease: "none",
      scrollTrigger: {
        trigger: ".jpin", pin: true, scrub: 1, start: "top top",
        end: () => "+=" + distance(), invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          fill.style.width = (p * 100) + "%";
          parcel.style.left = (p * 100) + "%";
          parcel.style.transform = `rotate(${p * 720}deg)`;
          railDots.forEach((d, i) => d.classList.toggle("on", p >= i / (railDots.length - 1) - 0.02));
        }
      }
    });

    stopAnimations((el, horizontalStart) => ({ trigger: el, containerAnimation: move, start: horizontalStart }));
  });

  mm.add("(max-width: 820px)", () => {
    stopAnimations((el, _h, verticalStart) => ({ trigger: el, start: verticalStart }));
  });

  // Section headings
  gsap.utils.toArray(".problem h2, .pricing h2, .final h2").forEach((el) => {
    gsap.from(el, { "--w": 60, autoAlpha: 0, y: 30, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } });
  });
  gsap.from(".plan", { autoAlpha: 0, y: 50, stagger: 0.15, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".plans", start: "top 80%" } });
  gsap.from(".final-box", { rotate: -20, y: 80, autoAlpha: 0, duration: 1, ease: "back.out(1.6)", scrollTrigger: { trigger: ".final", start: "top 75%" } });

  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
