// discord_app/modules/user_offers/OfferDateUtils.tsx
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/user_offers/OfferDateUtils.tsx");

export function parseOptionalOfferDate(acknowledgedAt) {
  let date = acknowledgedAt;
  if (null != acknowledgedAt) {
    const _Date = Date;
    date = new Date(acknowledgedAt);
  }
  return date;
}
