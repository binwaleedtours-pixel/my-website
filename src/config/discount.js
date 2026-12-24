// The only file that reads the discount setting. Pages show prices with <Price> (src/Price.jsx).
import { siteConfig } from "./siteConfig.js";

// Percentage off right now. 0 when the global discount is OFF.
export const discountPercent = siteConfig.globalDiscountEnabled ? siteConfig.discountPercentage : 0;

// What the customer pays for an original price.
export const finalPrice = (original) => Math.round(original * (1 - discountPercent / 100));

export const formatPKR = (n) => `PKR ${n.toLocaleString("en-US")}`;

// The same price for plain text (FAQ answers, WhatsApp messages).
export const priceText = (original) =>
  discountPercent > 0
    ? `${formatPKR(finalPrice(original))} (${discountPercent}% OFF, original price ${formatPKR(original)})`
    : formatPKR(original);
