import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap, petal } from "./motion";

const BLOBS = [petal(70, 8, 0.07), petal(74, 4, 0.13), petal(72, 6, 0.1), petal(74, 3, 0.09), petal(74, 12, 0.05)];
const GLOW = { night: "#99ddfd", ice: "#ffffff", indigo: "#ffffff", orchid: "#ffffff" };

/**
 * The scenes under the hero. One pinned stage: a wave of colour brings each scene, and the donkey climbs
 * from one picture to the next while the light behind him changes its shape.
 */
export function start(film) {
  gsap.registerPlugin(ScrollTrigger);
  const q = (s) => [...film.querySelectorAll(s)];
  const stage = film.querySelector(".stage");
  const donkey = film.querySelector(".film-donkey");
  const blob = film.querySelector(".film-blob path");
  const scenes = q(".scene");
  const waves = q(".film-wave");
  film.dataset.live = "";
  blob.setAttribute("d", BLOBS[0]);
  let c;
  let size = "";

  function build() {
    c?.revert();
    const [w, h] = [stage.clientWidth, stage.clientHeight];
    size = `${w}`;
    const dk = Math.min(w * (w < 900 ? 0.5 : 0.24), h * (w < 900 ? 0.25 : 0.42), 400);
    film.style.setProperty("--dk", `${dk}px`);
    const box = stage.getBoundingClientRect();
    // He looks over the top edge of every picture, a little to the side of its middle.
    const spots = scenes.map((s, i) => {
      const b = s.querySelector(".vis").getBoundingClientRect();
      const side = i === scenes.length - 1 ? 0 : (i % 2 ? 1 : -1) * b.width * 0.16;
      return { x: b.left - box.left + b.width / 2 - dk / 2 + side, y: b.top - box.top - dk * (i === scenes.length - 1 ? 0.52 : 0.45) };
    });
    c = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: film, start: "top 55%", end: "bottom bottom", scrub: 0.5 } });
      const show = (i, t) => {
        const s = scenes[i];
        tl.set(s, { autoAlpha: 1 }, t);
        tl.fromTo(s.querySelectorAll(".ch"), { autoAlpha: 0, scaleX: 1.9, color: GLOW[s.dataset.ground], transformOrigin: "0% 60%" }, { autoAlpha: 1, scaleX: 1, color: getComputedStyle(s).color, duration: 0.1, stagger: { amount: 0.12 }, ease: "power2.out" }, t);
        const rest = s.querySelectorAll(".scene-text p, .vis > .btn, .vis > p");
        if (rest.length) tl.fromTo(rest, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.12, stagger: 0.03, ease: "power2.out" }, t + 0.08);
        const pops = s.querySelectorAll(".pop");
        if (pops.length) tl.fromTo(pops, { autoAlpha: 0, y: 70, scale: 0.8 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.14, stagger: { amount: 0.12 }, ease: "back.out(1.5)" }, t);
        const later = s.querySelectorAll(".v-done, .v-dot");
        if (later.length) tl.fromTo(later, { scale: 0 }, { scale: 1, duration: 0.07, stagger: { amount: 0.22 }, ease: "back.out(2.4)" }, t + 0.18);
      };
      const hide = (i, t) => tl.to(scenes[i].querySelectorAll(".scene-text, .vis"), { autoAlpha: 0, y: -60, duration: 0.14, ease: "power2.in" }, t).set(scenes[i], { autoAlpha: 0 }, t + 0.15);

      gsap.set(scenes, { autoAlpha: 0 });
      tl.fromTo(donkey, { ...spots[0], y: h * 1.05, rotation: 10 }, { ...spots[0], rotation: 0, duration: 0.4, ease: "back.out(1.2)" }, 0);
      show(0, 0.1);
      for (let i = 1; i < scenes.length; i++) {
        const t = i - 0.15;
        const wave = waves[i - 1];
        const side = wave.classList.contains("side");
        const [axis, far] = side ? ["x", w] : ["y", h];
        hide(i - 1, t - 0.05);
        tl.set(wave, { autoAlpha: 1 }, t).fromTo(wave, { [axis]: far }, { [axis]: -far, duration: 0.42, ease: "power1.inOut" }, t);
        if (i > 1) tl.set(waves[i - 2], { autoAlpha: 0 }, t + 0.43);
        const to = spots[i];
        const mid = Math.min(to.y, spots[i - 1].y) - dk * 0.35;
        tl.to(donkey, { x: to.x, duration: 0.4, ease: "power1.inOut" }, t)
          .to(donkey, { y: Math.max(mid, -dk * 0.2), rotation: to.x > spots[i - 1].x ? 12 : -12, duration: 0.2, ease: "power2.out" }, t)
          .to(donkey, { y: to.y, rotation: 0, duration: 0.24, ease: "back.out(1.4)" }, t + 0.2)
          .to(blob, { morphSVG: { shape: BLOBS[i % BLOBS.length], shapeIndex: 0 }, duration: 0.4 }, t);
        show(i, t + 0.24);
      }
      tl.to({}, { duration: 0.25 });
      gsap.to(film.querySelector(".film-blob"), { rotation: 360, duration: 60, repeat: -1, ease: "none", transformOrigin: "50% 50%" });
    });
    ScrollTrigger.refresh();
  }
  build();

  // A phone's address bar changes only the height, which must not start everything again.
  let wait;
  const resize = () => {
    clearTimeout(wait);
    wait = setTimeout(() => `${stage.clientWidth}` !== size && build(), 200);
  };
  addEventListener("resize", resize);
  return () => {
    clearTimeout(wait);
    removeEventListener("resize", resize);
    c?.revert();
    delete film.dataset.live;
  };
}
