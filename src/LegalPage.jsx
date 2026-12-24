// Layout for Privacy Policy and Terms & Conditions: list of headings on the left, text on the right.
import { Children } from "react";
import { Link } from "react-router-dom";
import { Page, PageBanner } from "./shared";
import "./LegalPage.css";

// "1. Booking & Confirmation" -> "1-booking-confirmation"
const toId = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function LegalBlock({ title, children }) {
  return (
    <section id={toId(title)} className="legal-block">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function LegalPage({ title, photo, position, intro, children }) {
  const titles = Children.map(children, (block) => block.props.title);
  return (
    <Page>
      <PageBanner title={title} photo={photo} position={position} />
      <div className="wrap legal">
        <nav className="legal-nav" aria-label={title}>
          <ul>{titles.map((t) => <li key={t}><a href={`#${toId(t)}`}>{t}</a></li>)}</ul>
        </nav>
        <div>
          <p className="legal-intro">{intro}</p>
          {children}
          <Link to="/" className="btn btn-green">Back to Home</Link>
        </div>
      </div>
    </Page>
  );
}
