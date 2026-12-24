import { useState, useRef, useLayoutEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";
import logo from "./assets/BinWaleedTours.png";
import AnnouncementBar from "./Announcementbar";

// Menu links, used by the desktop menu and the phone menu.
const LINKS = [
  { to: "/", label: "Home" },
  { to: "/OurTour", label: "Our Tours" },
  { to: "/new-year-special-swat-kalam", label: "New Year Special 2027", badge: "New" },
  { to: "/About", label: "About Us" },
  { to: "/Our_Gallery", label: "Gallery" },
  { to: "/Contact_Us", label: "Contact" },
];

function MenuLinks({ onClick }) {
  return LINKS.map((link) => (
    <NavLink key={link.to} to={link.to} onClick={onClick}>
      {link.label}
      {link.badge && <span className="nav-badge">{link.badge}</span>}
    </NavLink>
  ));
}

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef(null);
  const closeMenu = () => setIsOpen(false);

  // Header (offer bar + navbar) ki height naap kar --header-h mein rakhta hai,
  // taake har page ka banner text header ke peeche na chhupe.
  useLayoutEffect(() => {
    const parts = headerRef.current.querySelectorAll(".announcement-bar, .nav-wrap");
    const update = () => {
      let height = 0;
      parts.forEach((p) => { height += p.offsetHeight; });
      document.documentElement.style.setProperty("--header-h", `${height}px`);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(headerRef.current);
    parts.forEach((p) => ro.observe(p));
    return () => ro.disconnect();
  }, []);

  return (
    <header className="header" ref={headerRef}>
      <AnnouncementBar />

      <div className="nav-wrap">
        <Link to="/" className="logo" onClick={closeMenu}>
          <img src={logo} alt="Bin Waleed Tours home" width="200" height="100" />
        </Link>

        <nav className="desktop-links" aria-label="Main menu">
          <MenuLinks />
        </nav>

        <Link to="/Contact_Us" className="btn btn-green desktop-btn">Book Now</Link>

        <button
          type="button"
          className={`menu-btn ${isOpen ? "is-open" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          <span /><span /><span />
        </button>
      </div>

      <div className={`mobile-menu ${isOpen ? "is-open" : ""}`} inert={!isOpen}>
        <nav className="mobile-links" aria-label="Phone menu">
          <MenuLinks onClick={closeMenu} />
        </nav>
        <Link to="/Contact_Us" className="btn btn-gold" onClick={closeMenu}>Book Now</Link>
      </div>
    </header>
  );
}

export default Header;
