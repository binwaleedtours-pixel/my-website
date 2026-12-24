import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { coupleExtra, couplePrice, toursData } from "./data/toursData";
import { discountPercent, finalPrice } from "./config/discount";
import { whatsappUrl } from "./config/contact";
import { DiscountBadge, Price } from "./Price";
import { Icon, Page, Ridge, WhatsAppIcon } from "./shared";
import "./TourDetailPage.css";

const SINGLE = "Single / Group Sharing";
const COUPLE = "Couple (Private Room)";
const MAX_PERSONS = 50;

/* ---------- Booking form: works out the price and opens WhatsApp ---------- */
function BookingForm({ tour }) {
  const [form, setForm] = useState({ name: "", travelDate: "", destination: tour.title, persons: "1", roomType: SINGLE });
  const [sent, setSent] = useState(false);

  const isCouple = form.roomType === COUPLE;
  const minPersons = isCouple ? 2 : 1;
  const persons = Math.max(Number(form.persons) || 0, minPersons);

  // Discount src/config/siteConfig.js se ON / OFF hota hai
  const originalTotal = tour.price * persons + (isCouple ? coupleExtra(tour) : 0);
  const total = finalPrice(originalTotal);
  const saved = originalTotal - total;

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }));
  const setPersons = (n) => update("persons", String(Math.min(Math.max(n, minPersons), MAX_PERSONS)));
  const setRoom = (roomType) => {
    const atLeast = roomType === COUPLE ? 2 : 1;
    setForm((f) => ({ ...f, roomType, persons: String(Math.max(Number(f.persons) || 0, atLeast)) }));
  };

  const submit = (e) => {
    e.preventDefault();
    const message = [
      "👋 *NEW TOUR BOOKING INQUIRY*",
      "",
      `📍 *Tour:* ${form.destination || tour.title}`,
      `👤 *Name:* ${form.name}`,
      `📅 *Travel Date:* ${form.travelDate}`,
      `👥 *Persons:* ${persons} Person(s)`,
      `🛌 *Stay Type:* ${form.roomType}`,
      ...(saved > 0 ? [`🎁 *Discount:* ${discountPercent}% OFF (Saved PKR ${saved.toLocaleString("en-US")})`] : []),
      `💵 *Total Price:* PKR ${total.toLocaleString("en-US")}`,
      "",
      "Please confirm availability!",
    ].join("\n");
    setSent(true);
    window.open(whatsappUrl(message), "_blank", "noopener");
  };

  if (sent) {
    return (
      <div className="pass" id="book" role="status">
        <h2>Opening WhatsApp...</h2>
        <p>Your message is written and ready. Press send in WhatsApp and our team will reply.</p>
        <button type="button" className="btn btn-green" onClick={() => setSent(false)}>Book Another Inquiry</button>
      </div>
    );
  }

  return (
    <form className="pass" id="book" onSubmit={submit}>
      <div className="pass-price">
        <span>Starting From</span> <DiscountBadge />
        <p><Price amount={tour.price} /> <small>/ person</small></p>
      </div>

      <fieldset className="rooms">
        <legend className="sr-only">Booking / Room Type</legend>
        {[[SINGLE, tour.price], [COUPLE, couplePrice(tour)]].map(([type, price]) => (
          <label key={type} className={form.roomType === type ? "is-on" : ""}>
            <input type="radio" name="roomType" checked={form.roomType === type} onChange={() => setRoom(type)} />
            <span>{type}</span>
            <Price amount={price} />
          </label>
        ))}
      </fieldset>

      <label className="field">
        <span>Full Name</span>
        <input type="text" name="name" autoComplete="name" placeholder="Your Name" value={form.name} onChange={(e) => update("name", e.target.value)} required />
      </label>
      <label className="field">
        <span>Destination</span>
        <input type="text" name="destination" value={form.destination} onChange={(e) => update("destination", e.target.value)} required />
      </label>
      <div className="pass-two">
        <label className="field">
          <span>Travel Date</span>
          <input type="date" name="travelDate" value={form.travelDate} onChange={(e) => update("travelDate", e.target.value)} required />
        </label>
        <div className="field">
          <label htmlFor="persons">Persons</label>
          <div className="stepper">
            <button type="button" onClick={() => setPersons(persons - 1)} disabled={persons <= minPersons} aria-label="One person less">−</button>
            <input
              id="persons" type="text" inputMode="numeric" value={form.persons} required
              onChange={(e) => update("persons", e.target.value.replace(/\D/g, "").slice(0, 2))}
              onBlur={() => setPersons(Number(form.persons) || 0)}
            />
            <button type="button" onClick={() => setPersons(persons + 1)} disabled={persons >= MAX_PERSONS} aria-label="One person more">+</button>
          </div>
        </div>
      </div>
      {isCouple && <p className="pass-note">Couple package requires minimum 2 persons. Includes Couple Private Room.</p>}

      <div className="pass-total" aria-live="polite">
        <span>Total Calculated Price</span>
        <Price amount={originalTotal} />
        {saved > 0 && <small>You save PKR {saved.toLocaleString("en-US")} ({discountPercent}% off)</small>}
      </div>
      <button type="submit" className="btn btn-wa"><WhatsAppIcon /> Book via WhatsApp</button>
    </form>
  );
}

function List({ items, icon }) {
  return <ul className="ticks">{items?.map((item) => <li key={item}><Icon name={icon} /> {item}</li>)}</ul>;
}

function TourDetailPage() {
  const { slug } = useParams();
  const tour = toursData.find((t) => t.slug === slug?.toLowerCase().trim());

  if (!tour) {
    return (
      <Page className="not-found">
        <div className="wrap">
          <h1>Tour Not Found</h1>
          <p>We could not find this tour. See all our tours instead.</p>
          <Link to="/OurTour" className="btn btn-green">Our Tours <Icon name="arrow" /></Link>
        </div>
      </Page>
    );
  }

  const { departures, services, importantNotes } = tour.tourDetails;
  // The "see the PDF" note is left out while a tour has no PDF
  const notes = importantNotes.filter((n) => tour.pdfUrl || !n.includes("PDF"));
  const facts = [
    { icon: "clock", label: "Duration", value: tour.duration },
    { icon: "people", label: "Group size", value: tour.groupSize || "20 - 22 People" },
    { icon: "star", label: "Rating", value: `${tour.rating.toFixed(1)} (${tour.reviewsCount} reviews)` },
  ];

  return (
    <Page>
      <section className="banner tour-banner on-photo">
        <img className="banner-photo" src={tour.cover || "/photos/banner-lg.webp"} alt="" fetchPriority="high" />
        <div className="wrap banner-in">
          <p className="tour-place"><Icon name="pin" /> {tour.location}</p>
          <h1>{tour.title}</h1>
          <div className="btn-row">
            <a href="#book" className="btn btn-gold">Book Now</a>
            {tour.pdfUrl && <a href={tour.pdfUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">Complete Tour Itinerary</a>}
          </div>
        </div>
        <Ridge />
      </section>

      <div className="wrap tour-grid">
        <div className="tour-main">
          <dl className="facts" data-show>
            {facts.map((f) => <div key={f.label}><Icon name={f.icon} /><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
          </dl>

          <section className="tour-overview">
            <div data-show>
              <h2>Overview</h2>
              <p>{tour.overview}</p>
              <h3>Highlights</h3>
              <List items={tour.highlights} icon="peak" />
            </div>
            <img src={tour.poster} alt={`${tour.name} tour poster`} width="1080" height="1350" loading="lazy" data-show="photo" />
          </section>

          <section>
            <h2 data-show>About This Tour</h2>
            <h3 data-show>Departure Cities</h3>
            <ul className="cities">{departures.map((c) => <li key={c} data-show><Icon name="pin" />{c}</li>)}</ul>
            <h3 data-show>Services Included</h3>
            <dl className="services">
              <div data-show><Icon name="hotel" /><dt>Accommodation</dt><dd>{services.accommodation}</dd></div>
              <div data-show><Icon name="meal" /><dt>Food</dt><dd>{services.food}</dd></div>
              <div data-show><Icon name="bus" /><dt>Transportation</dt><dd>{services.transportation}</dd></div>
            </dl>
          </section>

          <section className="in-out" data-show>
            <div><h3>What's Included</h3><List items={tour.included} icon="check" /></div>
            <div><h3>What's Excluded</h3><List items={tour.excluded} icon="close" /></div>
          </section>

          <section className="notes" data-show>
            <h3>Important Guidelines</h3>
            <ul>{notes.map((n) => <li key={n}>{n}</li>)}</ul>
          </section>

          {tour.pdfUrl && (
            <section className="pdf" data-show>
              <Icon name="document" />
              <div>
                <h3>Complete Tour Itinerary</h3>
                <p>View or download the detailed day-by-day plan brochure.</p>
              </div>
              <div className="btn-row">
                <a href={tour.pdfUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold">Open PDF</a>
                <a href={tour.pdfUrl} download className="btn btn-line">Download</a>
              </div>
            </section>
          )}
        </div>

        <aside className="tour-side"><BookingForm key={tour.slug} tour={tour} /></aside>
      </div>
    </Page>
  );
}

export default TourDetailPage;
