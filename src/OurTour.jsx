import { Link } from "react-router-dom";
import { Icon, Page, PageBanner } from "./shared";
import { DiscountBadge, Price } from "./Price";
import { couplePrice, toursData } from "./data/toursData";
import "./OurTour.css";

// [3, 4, 5, 6, 8]: the tours are grouped by how many days they take
const lengths = [...new Set(toursData.map((t) => t.days))];

function TourCard({ tour }) {
  const { small, large } = tour.photo;
  return (
    <li data-show>
      <Link to={`/tour/${tour.slug}`} className="tour-card">
        <span className="tour-photo">
          <img src={small} srcSet={small === large ? undefined : `${small} 560w, ${large} 1125w`} sizes="(max-width: 700px) 100vw, 500px" alt="" loading="lazy" decoding="async" />
          <DiscountBadge className="tour-off" />
        </span>
        <span className="tour-text">
          <strong>{tour.name}</strong>
          <span>{tour.departure}</span>
          <span className="tour-prices">
            <span>Solo <Price amount={tour.price} /></span>
            <span>Couple <Price amount={couplePrice(tour)} /></span>
          </span>
          <span className="tour-go">Book Now <Icon name="arrow" /></span>
        </span>
      </Link>
    </li>
  );
}

export default function OurTour() {
  return (
    <Page>
      <PageBanner title="Our Tour" photo="banner" wide position="50% 45%" />
      <section className="tours" id="tours" aria-labelledby="tours-h">
        <div className="wrap">
          <div className="head" data-show>
            <h2 id="tours-h">Featured Expeditions</h2>
            <p>Curated itineraries designed to showcase alpine beauty. From swift weekend escapes to comprehensive highland tours.</p>
          </div>
          {lengths.map((days) => {
            const tours = toursData.filter((t) => t.days === days);
            return (
              <div className="tour-row" key={days}>
                <h3 data-show><b>{days}</b> Days</h3>
                <ul className={tours.length === 1 ? "tour-list is-single" : "tour-list"}>
                  {tours.map((t) => <TourCard key={t.slug} tour={t} />)}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </Page>
  );
}
