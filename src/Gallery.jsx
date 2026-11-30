import React, { useCallback, useEffect, useRef, useState } from "react";
import "./Gallery.css";

import img1 from "./gallerySection/IMG_0644.webp";
import img2 from "./gallerySection/IMG_2795.webp";
import img3 from "./gallerySection/IMG_2871.webp";
import img4 from "./gallerySection/IMG_2926.webp";
import img5 from "./gallerySection/IMG_4409.webp";
import img6 from "./gallerySection/IMG_4440.webp";
import img7 from "./gallerySection/IMG_4497.webp";

const images = [
  { id: 1, url: img1, alt: "Mountain Views" },
  { id: 2, url: img2, alt: "Valley Adventures" },
  { id: 3, url: img3, alt: "Alpine Lakes" },
  { id: 4, url: img4, alt: "Camping Nights" },
  { id: 5, url: img5, alt: "Highland Trails" },
  { id: 6, url: img6, alt: "Golden Hours" },
  { id: 7, url: img7, alt: "Unforgettable Memories" },
];

const pad = (n) => String(n).padStart(2, "0");

function Gallery() {
  const gridRef = useRef(null);

  const [loadedCount, setLoadedCount] = useState(0);
  const [failed, setFailed] = useState({});
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState({});
  const [lightbox, setLightbox] = useState(null);

  const total = images.length;
  const percent = Math.round((loadedCount / total) * 100);

  /* 1) Preload: sab images load hone tak loader */
  useEffect(() => {
    let cancelled = false;
    let done = 0;

    const finish = (id, ok) => {
      if (cancelled) return;
      done += 1;
      setLoadedCount(done);
      if (!ok) setFailed((f) => ({ ...f, [id]: true }));
      if (done === total) setTimeout(() => !cancelled && setReady(true), 400);
    };

    images.forEach((img) => {
      const el = new Image();
      el.onload = () => finish(img.id, true);
      el.onerror = () => finish(img.id, false);
      el.src = img.url;
    });

    const safety = setTimeout(() => !cancelled && setReady(true), 12000);
    return () => {
      cancelled = true;
      clearTimeout(safety);
    };
  }, [total]);

  /* 2) Fade-in: har card jab screen par aaye to ek ek karke dikhe */
  useEffect(() => {
    if (!ready || !gridRef.current) return;
    const cards = gridRef.current.querySelectorAll("[data-id]");

    if (!("IntersectionObserver" in window)) {
      const all = {};
      images.forEach((i) => (all[i.id] = true));
      setVisible(all);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-id");
            setVisible((v) => ({ ...v, [id]: true }));
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );

    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [ready]);

  /* 3) Lightbox */
  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir) => setLightbox((i) => (i === null ? i : (i + dir + total) % total)),
    [total]
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, close, step]);

  return (
    <section
      className={`g-section ${ready ? "is-ready" : ""}`}
      aria-label="Photo gallery"
    >
      {/* Loader */}
      <div className="g-loader" aria-hidden={ready} role="status">
        <div className="g-loader__percent">
          {pad(percent)}
          <small>%</small>
        </div>
        <div className="g-loader__bar">
          <span style={{ transform: `scaleX(${percent / 100})` }} />
        </div>
        <p>
          Photos load ho rahi hain… {loadedCount} / {total}
        </p>
      </div>

      <div className="g-inner">
        <header className="g-head">
          <h2>Captured Moments</h2>
          {/* <p>
            A glimpse into the breathtaking landscapes and unforgettable
            memories from our recent expeditions.
          </p> */}
        </header>

        <div className="g-grid" ref={gridRef}>
          {images.map((img, i) => (
            <button
              key={img.id}
              type="button"
              data-id={img.id}
              className={`g-card ${visible[img.id] ? "is-visible" : ""}`}
              style={{ "--i": i % 4 }}
              onClick={() => setLightbox(i)}
              aria-label={`Open photo ${i + 1}`}
            >
              {failed[img.id] ? (
                <span className="g-card__fail">
                  Image load nahi hui
                  <br />
                  (path / naam check karein)
                </span>
              ) : (
                <img src={img.url} alt={img.alt} draggable="false" decoding="async" />
              )}
            </button>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div className="g-lightbox" onClick={close} role="dialog" aria-modal="true">
          <button className="g-lightbox__close" onClick={close} aria-label="Close">
            ✕
          </button>
          <button
            className="g-lightbox__nav g-lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Previous"
          >
            ‹
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={images[lightbox].url} alt={images[lightbox].alt} />
            <figcaption>
              {pad(lightbox + 1)} / {pad(total)}
            </figcaption>
          </figure>
          <button
            className="g-lightbox__nav g-lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Next"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}

export default Gallery;