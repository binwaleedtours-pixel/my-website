import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Icon, Ridge } from "./shared";
import { DiscountBadge, Price } from "./Price";
import { couplePrice, toursData } from "./data/toursData";
import "./Expeditions.css";

// Home page: a journey through six tours. The screen stays still while you
// scroll, and each new valley rises over the last one behind a mountain skyline.
const stops = toursData.slice(0, 6);

// Timing of the journey: every valley takes 1 to rise, then rests for REST.
const REST = 0.7;
const riseAt = (i) => 0.3 + i * (1 + REST);

// The road at the bottom: how high each stop sits, in % of the road's height
const heights = [70, 38, 58, 26, 48, 12];
const stopX = (i) => 4 + i * 18.4;
const roadLine = `M0 88 ${stops.map((_, i) => `L${stopX(i)} ${heights[i]}`).join(" ")} L100 34`;

export default function Expeditions() {
  const root = useRef(null);
  const journey = useRef(null);
  const [now, setNow] = useState(-1); // -1 is the opening title

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.5 },
        onUpdate: () => setNow(Math.floor((tl.time() - riseAt(0) - 0.6) / (1 + REST))),
      });
      gsap.utils.toArray(".scene").forEach((scene, i) => {
        tl.fromTo(scene, { "--up": "125%" }, { "--up": "-4%", duration: 1 }, riseAt(i))
          .fromTo(scene.querySelector(".scene-photo"), { scale: 1.25 }, { scale: 1, duration: 1 + REST }, riseAt(i))
          .fromTo(scene.querySelector(".scene-text"), { y: 130 }, { y: 0, duration: 0.9, ease: "power1.out" }, riseAt(i) + 0.15);
      });
      tl.fromTo(".road-gold", { clipPath: "inset(-10% 100% -10% 0%)" }, { clipPath: "inset(-10% 0% -10% 0%)", duration: riseAt(6) - riseAt(0) }, riseAt(0) + 0.6);
      tl.to(".road-title", { yPercent: -25, duration: 1 }, riseAt(0));
      journey.current = tl;
      return () => { journey.current = null; };
    });
  }, { scope: root });

  // Scroll to one valley (road buttons and keyboard users)
  const goTo = (i) => {
    const tl = journey.current;
    if (!tl) return;
    const { start, end } = tl.scrollTrigger;
    const part = (riseAt(i) + 1 + REST / 2) / tl.duration();
    window.scrollTo({ top: start + part * (end - start), behavior: "smooth" });
  };

  return (
    <>
      <section className="road" id="tours" aria-labelledby="tours-h" ref={root}>
        <Ridge color="var(--green-deep)" top />
        <div className="road-stage">
          <div className="road-title">
            <h2 id="tours-h"><span>Featured</span> <span>Expeditions</span></h2>
            <p>Curated itineraries designed to showcase alpine beauty. From swift weekend escapes to comprehensive highland tours.</p>
          </div>

          <ul className="scenes">
            {stops.map((tour, i) => (
              <li key={tour.slug} className="scene">
                <div className="scene-in">
                  <picture>
                    <source media="(max-width: 700px)" srcSet={tour.photo.small} />
                    <img className={`scene-photo ${tour.cover ? "" : "is-tall"}`} src={tour.cover || tour.photo.large} alt="" loading="lazy" decoding="async" />
                  </picture>
                  <div className="wrap scene-text">
                    <p className="scene-place"><Icon name="pin" /> {tour.location}</p>
                    <h3>{tour.name}</h3>
                    <p className="scene-days"><b>{tour.days}</b> Days <DiscountBadge className="off-badge" /></p>
                    <p className="scene-date">{tour.departure}</p>
                    <div className="scene-book">
                      <span>Solo <Price amount={tour.price} /></span>
                      <span>Couple <Price amount={couplePrice(tour)} /></span>
                      <Link
                        to={`/tour/${tour.slug}`}
                        className="btn btn-gold"
                        aria-label={`Book Now: ${tour.name}`}
                        onFocus={(e) => { if (e.target.matches(":focus-visible")) goTo(i); }}
                      >
                        Book Now <Icon name="arrow" />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <nav className={`route ${now >= 0 ? "is-on" : ""}`} aria-label="Go to a tour">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={roadLine} /></svg>
            <svg className="road-gold" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={roadLine} /></svg>
            {stops.map((tour, i) => (
              <button
                key={tour.slug}
                type="button"
                className={`${i <= now ? "is-done" : ""} ${i === now ? "is-now" : ""}`}
                style={{ left: `${stopX(i)}%`, top: `${heights[i]}%` }}
                aria-current={i === now ? "step" : undefined}
                onClick={() => goTo(i)}
              >
                <span>{tour.name}</span>
              </button>
            ))}
          </nav>
        </div>
      </section>
      <div className="road-end">
        <Link to="/OurTour" className="btn btn-gold" data-show>View All Expeditions <Icon name="arrow" /></Link>
        <Ridge />
      </div>
    </>
  );
}
