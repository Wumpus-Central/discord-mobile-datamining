// === Module 6227: OfferDateUtils ===

// Module 6227 (OfferDateUtils)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_offers/OfferDateUtils.tsx");

export function parseOptionalOfferDate(acknowledgedAt) {
  let date = acknowledgedAt;
  if (null != acknowledgedAt) {
    const _Date = Date;
    date = new Date(acknowledgedAt);
  }
  return date;
}