import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import PhotoGrid from "./Lightbox";
import { homeGallery } from "./data/photos";
import { Ridge } from "./shared";
import "./Gallery.css";

// "Captured Moments" on the Home and About pages.
// The photos start as a pile of prints and spread out to their places on scroll.
function Gallery() {
  const root = useRef(null);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const grid = root.current.querySelector(".moments-grid");
      const toCentre = (el) => ({
        x: grid.offsetWidth / 2 - (el.offsetLeft + el.offsetWidth / 2),
        y: Math.min(grid.offsetHeight, 500) / 2 - (el.offsetTop + el.offsetHeight / 2),
      });
      gsap.from(".moments-grid > li", {
        x: (i, el) => toCentre(el).x,
        y: (i, el) => toCentre(el).y,
        rotation: (i) => [-14, 6, 17, -7, 11, -19, 8][i],
        scale: 0.72,
        ease: "power1.inOut",
        scrollTrigger: { trigger: grid, start: "top 75%", end: "top 12%", scrub: 0.6, invalidateOnRefresh: true },
      });
    });
  }, { scope: root });

  return (
    <section className="band band-dark moments" aria-labelledby="moments-h" ref={root}>
      <Ridge color="var(--ink)" top />
      <div className="wrap">
        <div className="head" data-show><h2 id="moments-h">Captured Moments</h2></div>
        <PhotoGrid photos={homeGallery} className="moments-grid" sizes="(max-width: 700px) 50vw, 50vw" />
      </div>
    </section>
  );
}

export default Gallery;
