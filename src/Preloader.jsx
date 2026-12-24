import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import logo from "./assets/logo-loader.webp";
import "./Preloader.css";

const MAX_WAIT = 2500; // a slow connection never holds visitors longer than this
const HARD_LIMIT = 4500; // opens the site even if the device cannot run the animation

function Preloader({ onComplete }) {
  const root = useRef(null);
  const photo = useRef(null);
  const count = useRef(null);
  const done = useRef(onComplete);
  useLayoutEffect(() => { done.current = onComplete; }, [onComplete]);

  useLayoutEffect(() => {
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;
    let timer;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      done.current?.();
    };
    const failsafe = setTimeout(finish, HARD_LIMIT);

    const ctx = gsap.context(() => {
      const state = { p: 0 };
      const show = () => {
        count.current.textContent = `${Math.round(state.p)}%`;
        gsap.set(".pl-fill", { scaleX: state.p / 100 });
      };
      gsap.set(".pl-photo", { autoAlpha: 0, scale: calm ? 1 : 1.08 });

      const tl = gsap.timeline();
      tl.fromTo(".pl-logo", { autoAlpha: 0, scale: calm ? 1 : 0.95 }, { autoAlpha: 1, scale: 1, duration: 0.9, ease: "power2.out" }, 0)
        .fromTo(".pl-progress", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 0.2)
        .to(state, { p: 80, duration: 1.1, ease: "power1.out", onUpdate: show }, 0.1);

      const ready = photo.current.decode().catch(() => {}).then(() => {
        if (!cancelled) ctx.add(() => gsap.to(".pl-photo", { autoAlpha: 1, scale: 1, duration: 1.4, ease: "power2.out" }));
      });
      const cap = new Promise((r) => { timer = setTimeout(r, MAX_WAIT); });

      Promise.race([Promise.all([ready, tl.then()]), cap]).then(() => {
        if (cancelled) return;
        ctx.add(() => {
          tl.kill();
          gsap.timeline({ onComplete: finish })
            .to(state, { p: 100, duration: 0.35, ease: "power1.out", onUpdate: show })
            .to(".pl-center", { autoAlpha: 0, y: calm ? 0 : -14, duration: 0.4, ease: "power2.in" }, "+=0.1")
            .to(root.current, { autoAlpha: 0, duration: 0.5, ease: "power1.inOut" }, "-=0.15");
        });
      });
    }, root);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      clearTimeout(failsafe);
      ctx.revert();
      document.body.style.overflow = before;
    };
  }, []);

  return (
    <div className="pl" ref={root} role="status" aria-label="Loading Bin Waleed Tours">
      <picture>
        <source media="(max-width: 700px)" srcSet="/new-year-2027/hero-m.webp" />
        <img ref={photo} className="pl-photo" src="/new-year-2027/hero-1280.webp" alt="" fetchPriority="high" />
      </picture>
      <div className="pl-shade" />
      <div className="pl-center">
        <img className="pl-logo" src={logo} alt="" width="560" height="503" />
        <div className="pl-progress" aria-hidden="true">
          <div className="pl-line"><div className="pl-fill" /></div>
          <span ref={count}>0%</span>
        </div>
      </div>
    </div>
  );
}

export default Preloader;
