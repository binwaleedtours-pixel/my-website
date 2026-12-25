import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Icon, Ridge } from "./shared";
import Snow from "./Snow";
import "./Hero.css";

const SLIDE_TIME = 7000; // milliseconds each photo stays (same as --slide-time in Hero.css)

const slides = [
  {
    photo: "hero-village",
    title: "Turning Destinations into Memories.",
    text: "Embark on unforgettable journeys through Pakistan's most serene valleys, Lakes and rugged peaks.",
  },
  {
    photo: "hero-jacket",
    title: "Where Every Journey Tells a Story",
    text: "Travel through majestic mountains, scenic valleys, and hidden gems while creating memories with a family environment that last a lifetime.",
  },
  {
    photo: "hero-lake",
    title: "Experience Pakistan Like Never Before",
    text: "Discover breathtaking destinations, unforgettable adventures, and thoughtfully planned journeys with a registered tourism company.",
  },
];

// Slowly turning round badge with the company tagline
function Badge() {
  return (
    <svg className="hero-badge" viewBox="0 0 200 200" role="img" aria-label="Explore the north like never before">
      <defs><path id="badge-circle" d="M100 100m-76 0a76 76 0 1 1 152 0a76 76 0 1 1-152 0" /></defs>
      <circle cx="100" cy="100" r="98" className="badge-disc" />
      <circle cx="100" cy="100" r="92" className="badge-line" />
      <circle cx="100" cy="100" r="60" fill="#fff" />
      <circle cx="100" cy="100" r="60" className="badge-line" />
      <g className="badge-text"><text><textPath href="#badge-circle" textLength="468">EXPLORE THE NORTH ✦ LIKE NEVER BEFORE ✦ </textPath></text></g>
      <image href="/Fav-icon-binwaleedBg.png" x="58" y="58" width="84" height="84" />
    </svg>
  );
}
function Hero() {
  const [current, setCurrent] = useState(0);
  const [loadAll, setLoadAll] = useState(false);

  // Only the first photo loads with the page. The other two follow a moment later.
  useEffect(() => {
    const t = setTimeout(() => setLoadAll(true), 2500);
    return () => clearTimeout(t);
  }, []);

  // Next slide. Stays still for visitors who turned animations off.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = setTimeout(() => setCurrent((current + 1) % slides.length), SLIDE_TIME);
    return () => clearTimeout(t);
  }, [current]);

  return (
    <section className="hero on-photo">
      {slides.map((slide, i) => (i === 0 || loadAll || i === current) && (
        <picture key={slide.photo} className={`hero-photo ${slide.photo} ${i === current ? "is-current" : ""}`}>
          <source media="(max-width: 700px)" srcSet={`/photos/${slide.photo}-sm.webp`} />
          <img src={`/photos/${slide.photo}-lg.webp`} alt="" fetchPriority={i === 0 ? "high" : "low"} />
        </picture>
      ))}
      <Snow className="hero-snow" />

      <div className="wrap hero-in">
        {/* key restarts the text animation on every slide */}
        <div className="hero-copy" key={current}>
          <h1>{slides[current].title}</h1>
          <p>{slides[current].text}</p>
        </div>
        <Badge />
        <div className="btn-row hero-btns">
          <Link to="/Contact_Us" className="btn btn-gold">Book Now <Icon name="arrow" /></Link>
          <a href="#tours" className="btn btn-line">Explore Tours</a>
        </div>
        <div className="hero-dots">
          {slides.map((slide, i) => (
            <button key={slide.photo} type="button" className={i === current ? "is-current" : ""} onClick={() => setCurrent(i)} aria-label={`Show slide ${i + 1}: ${slide.title}`}>
              <img src={`/photos/${slide.photo}-thumb.webp`} alt="" width="96" height="64" />
            </button>
          ))}
        </div>
      </div>
      <Ridge />
    </section>
  );
}

export default Hero;
