// Photo grid tiles that open a full-screen viewer.
// Works with arrow keys, swipe, Escape and the on-screen buttons.
import { useEffect, useRef, useState } from "react";
import { Icon, Photo } from "./shared";
import { photoUrl } from "./data/photos";
import "./Lightbox.css";

export default function PhotoGrid({ photos, className, sizes }) {
  const [open, setOpen] = useState(null);
  const dialog = useRef(null);
  const touch = useRef(0);
  const go = (step) => setOpen((i) => (i + step + photos.length) % photos.length);

  const show = (i) => {
    setOpen(i);
    dialog.current.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const closed = () => {
    setOpen(null);
    document.documentElement.style.overflow = "";
  };
  useEffect(() => () => { document.documentElement.style.overflow = ""; }, []);

  const photo = open === null ? null : photos[open];

  return (
    <>
      <ul className={className}>
        {photos.map((p, i) => (
          <li key={p.name} className={p.big ? "tile-big" : undefined} data-show="photo">
            <button type="button" className="tile" onClick={() => show(i)} aria-label={`Open photo ${i + 1} of ${photos.length}`}>
              <Photo name={p.name} alt={p.alt} wide={p.wide} sizes={sizes} />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="viewer"
        aria-label="Photo viewer"
        onClose={closed}
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current.close(); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const moved = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(moved) > 50) go(moved < 0 ? 1 : -1);
        }}
      >
        {photo && (
          <figure>
            {/* The small photo shows at once behind the large one while it loads */}
            <img
              key={photo.name}
              src={photoUrl(photo.name)}
              alt={photo.alt}
              style={{ aspectRatio: photo.wide ? "4 / 3" : "3 / 4", backgroundImage: `url(${photoUrl(photo.name, "sm")})` }}
            />
            <figcaption aria-live="polite">{open + 1} / {photos.length}</figcaption>
          </figure>
        )}
        <button type="button" className="viewer-prev" onClick={() => go(-1)} aria-label="Previous photo"><Icon name="prev" /></button>
        <button type="button" className="viewer-next" onClick={() => go(1)} aria-label="Next photo"><Icon name="next" /></button>
        <button type="button" className="viewer-close" onClick={() => dialog.current.close()} aria-label="Close photo viewer"><Icon name="close" /></button>
      </dialog>
    </>
  );
}
