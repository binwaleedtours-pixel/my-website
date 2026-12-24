// Small building blocks used on every page.
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { photoUrl } from "./data/photos";
import { whatsappUrl } from "./config/contact";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Icons ---------- */
const ICONS = {
  peak: "M2 20 9 7l4 7 2.5-4L22 20ZM7 11l2 2 2-2",
  calendar: "M4 6h16v14H4ZM4 10h16M8 3v4M16 3v4M9 14l2 2 4-3",
  moon: "M20 14.5A8.5 8.5 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500Z",
  people: "M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM2.500 20c.4-4 3-6 6.500-6s6.100 2 6.500 6M16 4.500a3.500 3.500 0 0 1 0 6.200M18 14.500c2 .8 3.200 2.700 3.500 5.500",
  bus: "M4 5h16v12H4ZM4 11h16M12 5v6M7 17v2.500M17 17v2.500M7 14h.01M17 14h.01",
  flag: "M5 21V4M5 4c4-2 7 2 14 0v10c-7 2-10-2-14 0",
  star: "m12 3 2.700 5.800 6.300.8-4.600 4.300 1.200 6.200-5.600-3-5.600 3 1.200-6.200L3 9.600l6.300-.8Z",
  chat: "M4 4h16v12H10l-5 4v-4H4ZM8 9h8M8 12h5",
  pin: "M12 22s7-7.200 7-12.500a7 7 0 1 0-14 0C5 14.800 12 22 12 22ZM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
  hotel: "M4 21V5l9-2v18M13 9h7v12M2 21h20M7 8h.01M7 12h.01M7 16h.01M10 8h.01M10 12h.01M10 16h.01M16.500 13h.01M16.500 17h.01",
  meal: "M3 11h18a9 9 0 0 1-6 8.500V21H9v-1.500A9 9 0 0 1 3 11ZM9 8c-1.500-2 1.500-2.500 0-5M14 8c-1.500-2 1.500-2.500 0-5",
  heart: "M12 20.500S3 15.500 3 9.200A4.700 4.700 0 0 1 12 7a4.700 4.700 0 0 1 9 2.200c0 6.300-9 11.300-9 11.300Z",
  tent: "M12 4 2 20h20ZM12 4l-1-2M12 4l1-2M12 11l-5 9M12 11l5 9",
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 12h.01",
  document: "M6 3h8l4 4v14H6ZM14 3v4h4M9 12h6M9 16h6",
  phone: "M5 3h4l2 5-2.500 2a12 12 0 0 0 5.500 5.500l2-2.500 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z",
  mail: "M3 5h18v14H3ZM3 6l9 7 9-7",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3.500 2",
  check: "m4 12.500 5 5L20 6.500",
  arrow: "M4 12h16M14 6l6 6-6 6",
  prev: "m15 4-8 8 8 8",
  next: "m9 4 8 8-8 8",
  close: "M5 5l14 14M19 5 5 19",
};

export function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

export function WhatsAppIcon() {
  return (
    <svg className="wa-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.040 2C6.580 2 2.130 6.450 2.130 11.910c0 1.750.46 3.420 1.330 4.880L2 22l5.330-1.420c1.410.77 3.020 1.200 4.710 1.200 5.460 0 9.910-4.450 9.910-9.910C21.950 6.450 17.500 2 12.040 2zm5.830 14.190c-.24.67-1.400 1.280-1.930 1.360-.51.08-1.160.12-3.740-.92-3.150-1.280-5.230-4.490-5.390-4.710-.16-.22-1.270-1.690-1.270-3.230 0-1.540.81-2.280 1.100-2.590.29-.31.63-.39.84-.39h.61c.2 0 .47-.08.74.57.27.67.92 2.250 1 2.410.08.16.13.35.03.56-.1.210-.15.34-.31.52-.16.18-.34.4-.49.54-.16.16-.33.34-.14.66.19.32.84 1.390 1.800 2.250 1.240 1.100 2.280 1.440 2.600 1.600.32.16.51.14.7-.08.19-.22.82-.96 1.040-1.290.22-.33.44-.27.74-.16.3.11 1.900.9 2.230 1.060.33.16.55.24.63.37.08.13.08.75-.16 1.420z" />
    </svg>
  );
}

export function WhatsAppLink({ text, className = "btn btn-wa", children }) {
  return (
    <a className={className} href={whatsappUrl(text)} target="_blank" rel="noopener noreferrer">
      <WhatsAppIcon /> {children}
    </a>
  );
}

/* ---------- Photo: phones get the small file, large screens the large one ---------- */
export function Photo({ name, alt = "", sizes = "(max-width: 700px) 100vw, 50vw", wide = false, ...rest }) {
  return (
    <img
      src={photoUrl(name, "sm")}
      srcSet={`${photoUrl(name, "sm")} 560w, ${photoUrl(name)} ${wide ? 1500 : 1125}w`}
      sizes={sizes}
      alt={alt}
      width={wide ? 1500 : 1125}
      height={wide ? 1125 : 1500}
      loading="lazy"
      decoding="async"
      {...rest}
    />
  );
}

/* ---------- Mountain skyline that joins one section to the next ----------
   color = the colour of the section the mountains belong to.
   top   = place it above the section instead of at its bottom edge. */
export function Ridge({ color = "var(--cream)", top = false }) {
  return (
    <svg className={top ? "ridge ridge-top" : "ridge"} style={{ fill: color }} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      <path className="ridge-back" opacity=".45" d="M0 120V74l90-26 70 22 120-52 84 46 96-30 110 40 130-62 92 50 88-24 120 44 104-56 116 48 90-30 130 44v32Z" />
      <path d="M0 120V96l130-30 90 24 110-44 120 48 140-34 96 26 128-50 112 52 120-28 104 32 90-26 100 30 100-20v44Z" />
    </svg>
  );
}

/* ---------- A number that counts up when it is first seen, e.g. "2.5k+" ---------- */
export function CountUp({ value }) {
  const ref = useRef(null);
  useGSAP(() => {
    const [, digits, rest] = value.match(/^([\d.]+)(.*)$/);
    const decimals = digits.includes(".") ? 1 : 0;
    const n = { v: 0 };
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(n, {
        v: Number(digits),
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
        onUpdate: () => { ref.current.textContent = n.v.toFixed(decimals) + rest; },
      });
    });
  }, { scope: ref });
  return <span ref={ref}>{value}</span>;
}

/* ---------- Page wrapper: gives every page the same scroll animations ----------
   data-show          the element rises in when it reaches the screen
   data-show="photo"  the photo opens from top to bottom
   data-drift         the background photo moves slower than the page */
export function Page({ className = "", children }) {
  const root = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        e.target.style.setProperty("--wait", `${Math.min(i, 6) * 90}ms`);
        e.target.dataset.seen = "";
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    root.current.querySelectorAll("[data-show]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray("[data-drift]").forEach((el) => {
        gsap.fromTo(el, { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: el.parentElement, scrub: true } });
      });
      gsap.utils.toArray(".ridge-back").forEach((el) => {
        gsap.fromTo(el, { yPercent: 45 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "top 40%", scrub: true } });
      });
    });
  }, { scope: root });

  return <main className={`page ${className}`} ref={root}>{children}</main>;
}

/* ---------- Large photo banner at the top of the inner pages ---------- */
export function PageBanner({ title, photo, wide, position, crumb = title, children }) {
  return (
    <section className="banner">
      <Photo name={photo} wide={wide} sizes="100vw" className="banner-photo" style={{ objectPosition: position }} loading="eager" fetchPriority="high" />
      <div className="wrap banner-in">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span>{crumb}</span>
        </nav>
        <h1>{title}</h1>
        {children}
      </div>
      <Ridge />
    </section>
  );
}
