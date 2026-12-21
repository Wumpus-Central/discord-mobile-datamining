// === Module 14317: useMobileTenureBadgeImages ===

// Module 14317 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1393 */;
import _modDef14318 from "module_14318" /* 14318 */;
import _modDef14319 from "module_14319" /* 14319 */;
import _modDef14320 from "module_14320" /* 14320 */;
import _modDef14321 from "module_14321" /* 14321 */;
import _modDef14322 from "module_14322" /* 14322 */;
import _modDef14323 from "module_14323" /* 14323 */;
import _modDef14324 from "module_14324" /* 14324 */;
import _modDef14325 from "module_14325" /* 14325 */;
import _modDef14326 from "module_14326" /* 14326 */;
import _modDef14327 from "module_14327" /* 14327 */;
import _modDef14328 from "module_14328" /* 14328 */;
import _modDef14329 from "module_14329" /* 14329 */;
import _modDef14330 from "module_14330" /* 14330 */;
import _modDef14331 from "module_14331" /* 14331 */;
import _modDef14332 from "module_14332" /* 14332 */;
import _modDef14333 from "module_14333" /* 14333 */;
import _modDef14334 from "module_14334" /* 14334 */;
import _modDef14335 from "module_14335" /* 14335 */;
import _modDef14336 from "module_14336" /* 14336 */;
import _modDef14337 from "module_14337" /* 14337 */;
import _modDef14338 from "module_14338" /* 14338 */;
import _modDef14339 from "module_14339" /* 14339 */;
import _modDef14340 from "module_14340" /* 14340 */;
import _modDef14341 from "module_14341" /* 14341 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14318, medium: _modDef14319, large: _modDef14320 };
const obj2 = { small: _modDef14318, medium: _modDef14319, large: _modDef14320 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14321, medium: _modDef14322, large: _modDef14323 };
const obj3 = { small: _modDef14321, medium: _modDef14322, large: _modDef14323 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14324, medium: _modDef14325, large: _modDef14326 };
const obj4 = { small: _modDef14324, medium: _modDef14325, large: _modDef14326 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14327, medium: _modDef14328, large: _modDef14329 };
const obj5 = { small: _modDef14327, medium: _modDef14328, large: _modDef14329 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14330, medium: _modDef14331, large: _modDef14332 };
const obj6 = { small: _modDef14330, medium: _modDef14331, large: _modDef14332 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14333, medium: _modDef14334, large: _modDef14335 };
const obj7 = { small: _modDef14333, medium: _modDef14334, large: _modDef14335 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14336, medium: _modDef14337, large: _modDef14338 };
const obj8 = { small: _modDef14336, medium: _modDef14337, large: _modDef14338 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14339, medium: _modDef14340, large: _modDef14341 };
const result = size.fileFinishedImporting("modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx");

export function useMobileTenureBadgeImages(id) {
  let tmp = null;
  if (null != id) {
    tmp = obj[id];
  }
  return tmp;
}
export function getMobileTenureBadgeImages(arg0) {
  return obj[arg0];
}