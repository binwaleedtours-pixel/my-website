import { useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { CountUp, Icon, Photo, Ridge } from "./shared";
import "./AboutSection.css";

const stats = [
  { value: "70+", label: "Guided Expeditions" },
  { value: "4.9 ★", label: "Verified Rating" },
  { value: "2.5k+", label: "Happy Explorers" },
];

const title = <>Turning Travel Dreams Into Real Journeys</>;

function AboutSection() {
  const root = useRef(null);

  // A mountain-shaped window grows until the photo fills the screen
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".window", start: "top top", end: "bottom bottom", scrub: 0.5 } })
        .fromTo(".window-photo",
          { clipPath: "polygon(12% 101%, 28% 76%, 36% 83%, 50% 58%, 63% 80%, 71% 73%, 88% 101%)" },
          { clipPath: "polygon(-10% 101%, -10% -10%, 20% -20%, 50% -60%, 80% -20%, 110% -10%, 110% 101%)", duration: 1 }, 0)
        .fromTo(".window-photo img", { scale: 1.3 }, { scale: 1, duration: 1 }, 0)
        .to({}, { duration: 0.25 });
    });
  }, { scope: root });

  return (
    <section id="about" aria-labelledby="about-h" ref={root}>
      <div className="window">
        <div className="window-stage">
          <div className="window-text">
            <span className="label">Discover Our Story</span>
            <h2 id="about-h">{title}</h2>
          </div>
          <div className="window-photo">
            <img src="/new-year-2027/matiltan-river-1600.webp" alt="A river running through a snowy valley" width="1600" height="1067" loading="lazy" />
            {/* The same words in white: they appear exactly where the photo covers the dark ones */}
            <div className="window-text" aria-hidden="true">
              <span className="label">Discover Our Story</span>
              <p className="window-h">{title}</p>
            </div>
            <Ridge />
          </div>
        </div>
      </div>

      <div className="wrap story">
        <div>
          <p className="story-lead" data-show>Bin Waleed Tours is built for those who want to see more, explore further, and experience Pakistan beyond the usual routes.</p>
          <div className="story-photo" data-show="photo">
            <Photo name="img-4497" alt="A family on a Bin Waleed Tours trip beside a lake" data-drift="" />
          </div>
        </div>
        <div className="story-more">
          <h3 data-show>From Famous Destinations To Hidden Gems, We Make Every Journey Worth Remembering.</h3>
          <p data-show>From the breathtaking valleys of Naran and Kashmir to the majestic landscapes of Hunza, Skardu, Swat, and Fairy Meadows, we bring together carefully planned tours, comfortable travel, and memorable experiences.</p>
          <p data-show>Whether you're travelling with family, friends, or looking for your next adventure, we take care of the journey so you can focus on the moments that matter.</p>
          <ul className="story-points" data-show>
            <li><Icon name="peak" /><p><b>Authentic Local Guides</b>100% Safety Certified</p></li>
            <li><Icon name="tent" /><p><b>Luxury Mountain Stays</b>Handpicked Comfort</p></li>
          </ul>
          <div className="btn-row" data-show>
            <Link to="/About" className="btn btn-green">Explore Our Story <Icon name="arrow" /></Link>
            <Link to="/Contact_Us" className="btn btn-line">Plan Custom Trip</Link>
          </div>
        </div>

        <ul className="stats story-stats">
          {stats.map((s) => <li key={s.label} data-show><b><CountUp value={s.value} /></b>{s.label}</li>)}
        </ul>
      </div>
    </section>
  );
}

export default AboutSection;
