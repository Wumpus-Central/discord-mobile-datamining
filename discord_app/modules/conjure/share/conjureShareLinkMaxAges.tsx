// discord_app/modules/conjure/share/conjureShareLinkMaxAges.tsx
import util from "../../../intl/index.native.tsx";
import size from "../../../../_runtime/metro/00002__.js";

let c2 = 3600;
let c3 = 86400;
const items = [1800, 3600, 21600, 43200, 86400, 604800];
const result = size.fileFinishedImporting("modules/conjure/share/conjureShareLinkMaxAges.tsx");

export const CONJURE_SHARE_LINK_MAX_AGES = items;
export const CONJURE_SHARE_LINK_DEFAULT_MAX_AGE = 604800;
export function conjureShareLinkMaxAgeLabel(maxAge) {
  if (maxAge < c2) {
    const intl3 = util.intl;
    const obj2 = { minutes: maxAge / 60 };
    let formatToPlainStringResult = intl3.formatToPlainString(util.t.iXLF9W, obj2);
  } else if (maxAge < c3) {
    const intl2 = util.intl;
    const obj3 = { hours: maxAge / tmp };
    formatToPlainStringResult = intl2.formatToPlainString(util.t.xCjYxK, obj3);
  } else {
    const intl = util.intl;
    const obj = { days: maxAge / tmp9 };
    formatToPlainStringResult = intl.formatToPlainString(util.t["k2UNz+"], obj);
  }
  return formatToPlainStringResult;
}
