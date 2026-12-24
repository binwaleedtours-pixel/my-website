import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./NewYearTour.css";
import logo from "./assets/BinWaleedToursLogo.png";
import {
  tour, packages, packageDetails, pickups, details, activities,
  gallery, reasons, faqs, img, whatsappLink,
} from "./data/newYearTour";
import { DiscountBadge, Price } from "./Price";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ICONS = {
  peak: "M2 20 9 7l4 7 2.5-4L22 20ZM7 11l2 2 2-2",
  calendar: "M4 6h16v14H4ZM4 10h16M8 3v4M16 3v4M9 14l2 2 4-3",
  moon: "M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z",
  people: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20c.4-4 3-6 6.500-6s6.100 2 6.500 6M16 4.500a3.500 3.500 0 0 1 0 6.200M18 14.500c2 .8 3.200 2.700 3.500 5.500",
  bus: "M4 5h16v12H4ZM4 11h16M12 5v6M7 17v2.500M17 17v2.500M7 14h.01M17 14h.01",
  flag: "M5 21V4M5 4c4-2 7 2 14 0v10c-7 2-10-2-14 0",
  spark: "M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4",
  fire: "M12 2c1 4 6 6.500 6 12a6 6 0 0 1-12 0c0-2.500 1.500-4 2.500-5.500.5 1.500 1.200 2.200 2 2.500C10.500 8 10.500 5 12 2Z",
  disc: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM6.500 12A5.500 5.500 0 0 1 12 6.500",
  cake: "M4 20v-8h16v8ZM3 20h18M4 15c2 2 3.300 2 5.300 0 2 2 3.400 2 5.400 0 2 2 3.300 2 5.300 0M12 12V8M12 5.500V5",
  star: "m12 3 2.700 5.800 6.300.8-4.600 4.300 1.200 6.200-5.600-3-5.600 3 1.200-6.200L3 9.600l6.300-.8Z",
  chat: "M4 4h16v12H10l-5 4v-4H4ZM8 9h8M8 12h5",
  pin: "M12 22s7-7.200 7-12.500a7 7 0 1 0-14 0C5 14.800 12 22 12 22ZM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
  prev: "m15 4-8 8 8 8",
  next: "m9 4 8 8-8 8",
  close: "M5 5l14 14M19 5 5 19",
};

function Icon({ name }) {
  return (
    <svg className="ny-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="ny-wa" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.040 2C6.580 2 2.130 6.450 2.130 11.910c0 1.750.46 3.420 1.330 4.880L2 22l5.330-1.420c1.410.77 3.020 1.200 4.710 1.200 5.460 0 9.910-4.450 9.910-9.910C21.950 6.450 17.500 2 12.040 2zm5.830 14.190c-.24.67-1.400 1.280-1.930 1.360-.51.08-1.160.12-3.740-.92-3.150-1.280-5.230-4.490-5.390-4.710-.16-.22-1.270-1.690-1.270-3.230 0-1.540.81-2.280 1.100-2.590.29-.31.63-.39.84-.39h.61c.2 0 .47-.08.74.57.27.67.92 2.250 1 2.410.08.16.13.35.03.56-.1.210-.15.34-.31.52-.16.18-.34.4-.49.54-.16.16-.33.34-.14.66.19.32.84 1.390 1.800 2.250 1.240 1.100 2.280 1.440 2.600 1.600.32.16.51.14.7-.08.19-.22.82-.96 1.040-1.290.22-.33.44-.27.74-.16.3.11 1.900.9 2.230 1.060.33.16.55.24.63.37.08.13.08.75-.16 1.420z" />
    </svg>
  );
}

function BookLink({ pkg, className = "ny-btn ny-btn-gold", children }) {
  return (
    <a className={className} href={whatsappLink(pkg)} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Photo({ name, alt, sizes, ...rest }) {
  return (
    <img src={img(name, 640)} srcSet={rest.width <= 640 ? undefined : `${img(name, 640)} 640w, ${img(name, 1600)} ${rest.width || 1600}w`} sizes={sizes} alt={alt} loading="lazy" decoding="async" {...rest} />
  );
}

// Mountain skyline that joins one section to the next.
function Ridge({ className }) {
  return (
    <svg className={`ny-ridge ${className}`} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      <path opacity=".45" d="M0 120V74l90-26 70 22 120-52 84 46 96-30 110 40 130-62 92 50 88-24 120 44 104-56 116 48 90-30 130 44v32Z" />
      <path d="M0 120V96l130-30 90 24 110-44 120 48 140-34 96 26 128-50 112 52 120-28 104 32 90-26 100 30 100-20v44Z" />
    </svg>
  );
}

const BURSTS = [
  { x: 862, y: 185, r: 100, rays: 22, tone: "gold", delay: 0 },
  { x: 1000, y: 84, r: 66, rays: 18, tone: "ice", delay: 1.6 },
  { x: 1112, y: 205, r: 84, rays: 20, tone: "gold", delay: 3.1 },
];

function Fireworks() {
  return (
    <svg className="ny-fireworks" viewBox="0 0 1200 500" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
      {BURSTS.map((b) => (
        <g key={b.x} transform={`translate(${b.x} ${b.y})`}>
          <g className={`ny-burst ${b.tone}`} style={{ "--d": `${b.delay}s` }}>
            {Array.from({ length: b.rays }, (_, i) => {
              const a = (i / b.rays) * Math.PI * 2;
              const r = b.r * (i % 2 ? 0.72 : 1);
              const px = Math.cos(a) * r;
              const py = Math.sin(a) * r;
              const droop = r * 0.12;
              return (
                <g key={i}>
                  <path d={`M${px * 0.24} ${py * 0.24}Q${px * 0.7} ${py * 0.7} ${px} ${py + droop}`} />
                  <circle cx={px} cy={py + droop} r={i % 2 ? 1.6 : 2.4} />
                </g>
              );
            })}
          </g>
        </g>
      ))}
    </svg>
  );
}

// Light snowfall. Stops when off screen, in a background tab, or with reduced motion.
function Snow() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, raf = 0, flakes = [];
    const size = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
      flakes = Array.from({ length: Math.min(90, Math.round(w / 12)) }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: 0.8 + Math.random() * 2.2, p: Math.random() * 6,
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,.8)";
      for (const f of flakes) {
        f.y += f.r * 0.32;
        f.x += Math.sin(f.y / 60 + f.p) * 0.35;
        if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);
  return <canvas className="ny-snow" ref={ref} aria-hidden="true" />;
}

function Badge() {
  return (
    <svg className="ny-badge" viewBox="0 0 200 200" role="img" aria-label="New Year 2027 celebration">
      <defs><path id="ny-ring" d="M100 100m-76 0a76 76 0 1 1 152 0a76 76 0 1 1-152 0" /></defs>
      <circle cx="100" cy="100" r="98" className="disc" />
      <circle cx="100" cy="100" r="92" className="line" />
      <circle cx="100" cy="100" r="60" className="line" />
      <g className="ring"><text><textPath href="#ny-ring" textLength="468">HAPPY NEW YEAR ✦ SWAT &amp; KALAM ✦ </textPath></text></g>
      <text x="100" y="113" textAnchor="middle" className="num">2027</text>
    </svg>
  );
}

// Calendar days until departure, counted in Pakistan time.
function daysToGo() {
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Karachi" });
  return Math.round((Date.parse(tour.departureISO) - Date.parse(today)) / 864e5);
}
function departureNote(days) {
  if (days < 0) return null;
  if (days === 0) return "Departing today";
  return days === 1 ? "Departing tomorrow" : `${days} days until departure`;
}

function Gallery() {
  const [open, setOpen] = useState(null);
  const dialog = useRef(null);
  const touch = useRef(0);
  const last = gallery.length;
  const go = (step) => setOpen((i) => (i + step + last) % last);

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

  const item = open === null ? null : gallery[open];
  return (
    <>
      <ul className="ny-gallery">
        {gallery.map((g, i) => (
          <li key={g.image} className={g.size || ""}>
            <button type="button" onClick={() => show(i)} aria-label={`Open photo: ${g.title}, ${g.place}`}>
              <Photo name={g.image} alt={g.alt} sizes={g.size === "big" || g.size === "wide" ? "(max-width: 700px) 100vw, 50vw" : "(max-width: 700px) 50vw, 25vw"} width={g.w} height={g.h} />
              <span><b>{g.title}</b>{g.place}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="ny ny-lightbox"
        aria-label="Photo viewer"
        onClose={closed}
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current.close(); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        }}
      >
        {item && (
          <figure>
            <img key={item.image} src={img(item.image, 1600)} alt={item.alt} width={item.w} height={item.h} style={{ "--w": item.w, "--h": item.h, backgroundImage: `url(${img(item.image, 640)})` }} />
            <figcaption aria-live="polite"><b>{item.title}</b> {item.place} <span>{open + 1} of {last}</span></figcaption>
          </figure>
        )}
        <button type="button" className="prev" onClick={() => go(-1)} aria-label="Previous photo"><Icon name="prev" /></button>
        <button type="button" className="next" onClick={() => go(1)} aria-label="Next photo"><Icon name="next" /></button>
        <button type="button" className="close" onClick={() => dialog.current.close()} aria-label="Close photo viewer"><Icon name="close" /></button>
      </dialog>
    </>
  );
}

function Booking({ days }) {
  const [pkg, setPkg] = useState(packages[0].id);
  return (
    <section className="ny-booking" id="booking" aria-labelledby="ny-booking-h">
      <Photo name="malam-jabba-sunset" alt="" sizes="100vw" className="ny-booking-bg" />
      <div className="ny-wrap">
        <div>
          <h2 id="ny-booking-h">READY TO WELCOME 2027 IN SWAT?</h2>
          <p className="ny-lead">
            {days < 0 ? "This tour has departed. Message us to hear about the next one." : "Limited seats available. Reserve your adventure today!"}
          </p>
        </div>
        <form className="ny-pass" onSubmit={(e) => e.preventDefault()}>
          <fieldset>
            <legend>Choose your package</legend>
            {packages.map((p) => (
              <label key={p.id} className={pkg === p.id ? "on" : ""}>
                <input type="radio" name="ny-package" value={p.id} checked={pkg === p.id} onChange={() => setPkg(p.id)} />
                <span>{p.booking}</span>
                <Price amount={p.price} />
              </label>
            ))}
          </fieldset>
          <p className="ny-pass-date">
            <span>Departure date</span>
            <b>{tour.departure}</b>
          </p>
          <BookLink pkg={pkg} className="ny-btn ny-btn-wa">
            <WhatsAppIcon /> Book {pkg.toLowerCase()} on WhatsApp
          </BookLink>
          <p className="ny-small">Opens WhatsApp with your message ready to send to <span className="ny-nowrap">{tour.phoneLabel}</span>.</p>
        </form>
      </div>
    </section>
  );
}

const SECTIONS = [
  ["#details", "Tour details"], ["#packages", "Packages"], ["#pickup", "Pickup locations"],
  ["#celebration", "Celebration"], ["#gallery", "Gallery"], ["#faq", "Questions"],
];

function PageFooter() {
  return (
    <footer className="ny-foot">
      <div className="ny-wrap ny-foot-grid">
        <div>
          <Link to="/"><img src={logo} alt="Bin Waleed Tours home" width="200" loading="lazy" /></Link>
          <p>New Year Special 2027. Swat and Kalam, departing {tour.departure}.</p>
        </div>
        <nav aria-label="On this page">
          <h2>On this page</h2>
          <ul>{SECTIONS.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
        </nav>
        <nav aria-label="Bin Waleed Tours website">
          <h2>Bin Waleed Tours</h2>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/OurTour">Our Tours</Link></li>
            <li><Link to="/About">About Us</Link></li>
            <li><Link to="/Contact_Us">Contact</Link></li>
            <li><Link to="/privacypolicy">Privacy Policy</Link></li>
            <li><Link to="/termandconditions">Terms and Conditions</Link></li>
          </ul>
        </nav>
        <div>
          <h2>Get in touch</h2>
          <ul>
            <li><a href={`tel:+${tour.whatsapp}`}>{tour.phoneLabel}</a></li>
            <li><a href={`mailto:${tour.email}`}>{tour.email}</a></li>
            <li>{tour.address}</li>
            <li><BookLink className="ny-foot-wa"><WhatsAppIcon /> Book on WhatsApp</BookLink></li>
          </ul>
        </div>
      </div>
      <div className="ny-wrap ny-foot-end">
        <p>© 2026 Bin Waleed Tours. All rights reserved.</p>
        <p>
          <a href="https://www.facebook.com/binwaleedtours" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="https://www.instagram.com/binwaleedtours/" target="_blank" rel="noopener noreferrer">Instagram</a>
        </p>
      </div>
    </footer>
  );
}

export default function NewYearTour() {
  const days = daysToGo();
  const note = departureNote(days);
  const root = useRef(null);
  const hero = useRef(null);
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const before = document.title;
    document.title = tour.seoTitle;
    // The floating button rests while the hero or booking card is on screen
    const visible = new Set();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) visible[e.isIntersecting ? "add" : "delete"](e.target);
      setShowBar(visible.size === 0);
    });
    io.observe(hero.current);
    io.observe(document.getElementById("booking"));
    return () => { document.title = before === tour.seoTitle ? "Bin Waleed Tours" : before; io.disconnect(); };
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Mountains drift slower than the page
      gsap.to(".ny-hero picture img", { yPercent: 14, ease: "none", scrollTrigger: { trigger: ".ny-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.fromTo(".ny-booking-bg", { yPercent: -9 }, { yPercent: 9, ease: "none", scrollTrigger: { trigger: ".ny-booking", scrub: true } });
    });
  }, { scope: root });

  // Sections rise in and photos open as they reach the screen (styles: [data-reveal]).
  // The browser reports visibility itself, so nothing can stay hidden if the layout moves.
  useEffect(() => {
    const targets = root.current.querySelectorAll(
      ".ny-head, .ny-facts > div, .ny-prices article, .ny-stops > li, .ny-why li, .ny-why figure, .ny-pass, .ny-faq details, .ny-acts > li, .ny-gallery > li"
    );
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        e.target.style.setProperty("--wait", `${Math.min(i, 6) * 90}ms`);
        e.target.dataset.reveal = "in";
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    targets.forEach((el) => { el.dataset.reveal = "wait"; io.observe(el); });
    return () => {
      io.disconnect();
      targets.forEach((el) => { delete el.dataset.reveal; });
    };
  }, []);

  return (
    <div className="ny" ref={root}>
      <main>
        <section className="ny-hero" ref={hero} aria-labelledby="ny-h1">
          <picture>
            <source media="(max-width: 700px)" srcSet="/new-year-2027/hero-m.webp" />
            <img src="/new-year-2027/hero-1280.webp" srcSet="/new-year-2027/hero-1280.webp 1280w, /new-year-2027/hero-2000.webp 2000w" sizes="100vw" alt="Snow-covered peaks above a deep valley in Kalam" width="2000" height="986" fetchPriority="high" />
          </picture>
          <Fireworks />
          <Snow />
          <div className="ny-wrap ny-hero-in">
            <div className="ny-hero-copy">
              <h1 id="ny-h1">NEW YEAR SPECIAL <span>2027</span></h1>
              <p className="ny-hero-sub">WELCOME THE NEW YEAR IN THE MAGICAL VALLEYS OF SWAT &amp; KALAM!</p>
              <p className="ny-hero-facts">3 DAYS <i>•</i> 2 NIGHTS <i>•</i> UNFORGETTABLE MEMORIES</p>
            </div>
            <Badge />
            <div className="ny-hero-book">
              <ul className="ny-tickets">
                {packages.map((p) => (
                  <li key={p.id}>
                    <BookLink pkg={p.id} className="ny-ticket">
                      <span>{p.name}</span>
                      <Price amount={p.price} />
                    </BookLink>
                  </li>
                ))}
              </ul>
              <div className="ny-cta">
                <BookLink><WhatsAppIcon /> BOOK YOUR SEAT NOW</BookLink>
                <a className="ny-btn ny-btn-line" href="#details">EXPLORE THE TOUR</a>
              </div>
            </div>
          </div>
          <Ridge className="to-snow" />
        </section>

        <section className="ny-snowy ny-details" id="details" aria-labelledby="ny-details-h">
          <div className="ny-wrap">
            <div className="ny-head">
              <h2 id="ny-details-h">Three days in the snow, one unforgettable midnight</h2>
              {note && <p className="ny-days">{note}</p>}
            </div>
            <dl className="ny-facts">
              {details.map((d) => (
                <div key={d.label}><Icon name={d.icon} /><dt>{d.label}</dt><dd>{d.value}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="ny-snowy ny-packages" id="packages" aria-labelledby="ny-packages-h">
          <div className="ny-wrap">
            <div className="ny-head"><h2 id="ny-packages-h">Choose your package</h2></div>
            <div className="ny-prices">
              {packages.map((p, i) => (
                <article key={p.id} className={i ? "dark" : ""}>
                  <Photo name={i ? "lake-winter" : "kalam-family-snow"} alt="" sizes="(max-width: 700px) 100vw, 50vw" width={i ? 960 : 1600} height={i ? 540 : 1067} />
                  <DiscountBadge className="ny-off" />
                  <div>
                    <h3>{p.name.toUpperCase()}</h3>
                    <p>{p.note}</p>
                    <p className="ny-price"><Price amount={p.price} /></p>
                    <dl>
                      {packageDetails.map((d) => (
                        <div key={d.label}><dt>{d.label}</dt><dd>{d.value || "Confirm on WhatsApp"}</dd></div>
                      ))}
                    </dl>
                    <BookLink pkg={p.id} className={`ny-btn ${i ? "ny-btn-gold" : "ny-btn-green"}`}><WhatsAppIcon /> BOOK NOW</BookLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ny-pickup" id="pickup" aria-labelledby="ny-pickup-h">
          <div className="ny-wrap">
            <div className="ny-head">
              <h2 id="ny-pickup-h">YOUR JOURNEY STARTS HERE!</h2>
              <p>Join the group in any of four cities. We confirm your exact pickup point and time on WhatsApp.</p>
            </div>
            <ul className="ny-stops">
              {pickups.map((p) => (
                <li key={p.city}><Icon name="pin" /><h3>{p.city}</h3><p>{p.point || "Point and time on WhatsApp"}</p></li>
              ))}
              <li className="end"><Icon name="peak" /><p>Destination</p><h3>Swat &amp; Kalam</h3></li>
            </ul>
          </div>
        </section>

        <section className="ny-night" id="celebration" aria-labelledby="ny-night-h">
          <Ridge className="to-night" />
          <div className="ny-wrap">
            <div className="ny-head">
              <h2 id="ny-night-h">CELEBRATE NEW YEAR UNDER THE STARS!</h2>
              <p>Five ways to see out 2026 and bring in 2027.</p>
            </div>
            <ul className="ny-acts">
              {activities.map((a) => (
                <li key={a.id} className={a.id}>
                  <Photo name={a.image} alt={a.alt} sizes="(max-width: 700px) 100vw, 50vw" />
                  <div><Icon name={a.icon} /><h3>{a.title}</h3><p>{a.text}</p></div>
                </li>
              ))}
            </ul>
            <p className="ny-small">The bonfire photo is from one of our tours. The other celebration photos are illustrative.</p>
          </div>
        </section>

        <section className="ny-night ny-places" id="gallery" aria-labelledby="ny-gallery-h">
          <div className="ny-wrap">
            <div className="ny-head">
              <h2 id="ny-gallery-h">Winter in Swat and Kalam</h2>
              <p>Tap a photo to see it in full. Snow, road access and stops depend on the weather and the final itinerary.</p>
            </div>
            <Gallery />
          </div>
          <Ridge className="to-snow" />
        </section>

        <section className="ny-snowy ny-why" id="why" aria-labelledby="ny-why-h">
          <div className="ny-wrap">
            <figure>
              <Photo name="group" alt="A group of travellers beside the road on a Bin Waleed Tours trip" sizes="(max-width: 900px) 100vw, 50vw" width="1600" height="1200" />
              <figcaption>Travellers on one of our group tours</figcaption>
            </figure>
            <div>
              <h2 id="ny-why-h">Why choose Bin{"\u00a0"}Waleed{"\u00a0"}Tours?</h2>
              <ul>
                {reasons.map((r) => (
                  <li key={r.title}><Icon name={r.icon} /><div><h3>{r.title}</h3><p>{r.text}</p></div></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Booking days={days} />

        <section className="ny-snowy ny-faq" id="faq" aria-labelledby="ny-faq-h">
          <div className="ny-wrap">
            <div>
              <h2 id="ny-faq-h">Questions before you book</h2>
              <p>Need something else? Our team is on WhatsApp.</p>
              <BookLink className="ny-btn ny-btn-green"><WhatsAppIcon /> Ask on WhatsApp</BookLink>
            </div>
            <div>
              {faqs.map((f, i) => (
                <details key={f.q} name="ny-faq" open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <PageFooter />

      <div className={`ny-bar ${showBar ? "show" : ""}`} inert={!showBar}>
        <p>From <Price amount={packages[0].price} /></p>
        <BookLink className="ny-btn ny-btn-wa"><WhatsAppIcon /> Book on WhatsApp</BookLink>
      </div>
    </div>
  );
}
