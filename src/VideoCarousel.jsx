import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { CountUp, Icon, Photo } from "./shared";
import { contact } from "./config/contact";
import "./VideoCarousel.css";

// The video downloads and plays only while it is on screen.
function Reel({ name }) {
  const ref = useRef(null);
  useEffect(() => {
    const video = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    io.observe(video);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={`/videos/${name}.mp4`} poster={`/videos/${name}.webp`} width="480" height="854" muted loop playsInline preload="none" aria-hidden="true" />;
}

// Three columns of the wall. "video:" plays a clip, the rest are photos.
const wall = [
  ["img-1219", "video:naran", "img-2736", "img-1431"],
  ["img-6723", "img-2945", "video:naranalbum", "img-1159"],
  ["img-4499", "img-1073", "img-6662", "img-2795"],
];

function VideoCarousel() {
  const root = useRef(null);

  // The columns of the wall move in opposite directions while you scroll
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray(".wall-col").forEach((col, i) => {
        const way = i % 2 ? 1 : -1;
        gsap.fromTo(col, { yPercent: -12 * way }, { yPercent: 12 * way, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.5 } });
      });
    });
  }, { scope: root });

  return (
    <section className="band-sand reels" aria-labelledby="reels-h" ref={root}>
      <div className="wrap reels-in">
        <div className="reels-text">
          <span className="label" data-show>Live Community Stories</span>
          <h2 id="reels-h" data-show>Catch All Real Adventures on Instagram</h2>
          <p data-show>Explore daily updates, traveler reviews, behind-the-scenes moments, and real-time video stories from our latest group tours across Pakistan.</p>
          <ul className="reels-stats" data-show>
            <li><b><CountUp value="50k+" /></b>Community</li>
            <li><b><CountUp value="4.9 ★" /></b>Rating</li>
          </ul>
          <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-green" data-show>
            Visit Instagram @binwaleedtours <Icon name="arrow" />
          </a>
        </div>
      </div>
      <div className="wall" aria-hidden="true">
        {wall.map((col) => (
          <div className="wall-col" key={col[0]}>
            {col.map((item) => item.startsWith("video:")
              ? <Reel key={item} name={item.slice(6)} />
              : <Photo key={item} name={item} sizes="280px" />)}
          </div>
        ))}
      </div>
    </section>
  );
}

export default VideoCarousel;
