import { Link } from "react-router-dom";
import { Icon } from "./shared";
import "./SplitCards.css";

// Two very large lines of text. The photo shows through the letters,
// and fills the whole row when the mouse is over it.
function SplitCards() {
  return (
    <section className="words" aria-label="Ways to travel">
      <a href="#tours" className="word" style={{ "--photo": "url(/photos/camp.webp)" }}>
        <span className="wrap">
          <span className="word-top" data-show><span>Travel with Bin Waleed</span><em>Explore Tours <Icon name="arrow" /></em></span>
          <strong data-show>Public Tours</strong>
        </span>
      </a>
      <Link to="/customizetours" className="word" style={{ "--photo": "url(/new-year-2027/kalam-river-1600.webp)" }}>
        <span className="wrap">
          <span className="word-top" data-show><span>Tailored Experiences</span><em>Start Planning <Icon name="arrow" /></em></span>
          <strong data-show>Customize your Tour</strong>
        </span>
      </Link>
    </section>
  );
}

export default SplitCards;
