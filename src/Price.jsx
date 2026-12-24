import { discountPercent, finalPrice, formatPKR } from "./config/discount";
import "./Price.css";

const onSale = discountPercent > 0;

// Discount ON: original price crossed out + discounted price. OFF: original price only.
export function Price({ amount }) {
  return (
    <span className={onSale ? "price on-sale" : "price"}>
      {onSale && (
        <s className="price-old">
          <span className="price-sr">Original price </span>
          {formatPKR(amount)}
        </s>
      )}
      <span className="price-now">
        <small>PKR</small> {finalPrice(amount).toLocaleString("en-US")}
      </span>
    </span>
  );
}

// "10% OFF" label. Shows nothing when the discount is OFF.
export function DiscountBadge({ className = "price-badge" }) {
  return onSale ? <span className={className}>{discountPercent}% OFF</span> : null;
}
