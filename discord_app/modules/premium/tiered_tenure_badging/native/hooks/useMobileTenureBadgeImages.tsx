// === Module 14271: useMobileTenureBadgeImages ===

// Module 14271 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1393 */;
import _modDef14272 from "module_14272" /* 14272 */;
import _modDef14273 from "module_14273" /* 14273 */;
import _modDef14274 from "module_14274" /* 14274 */;
import _modDef14275 from "module_14275" /* 14275 */;
import _modDef14276 from "module_14276" /* 14276 */;
import _modDef14277 from "module_14277" /* 14277 */;
import _modDef14278 from "module_14278" /* 14278 */;
import _modDef14279 from "module_14279" /* 14279 */;
import _modDef14280 from "module_14280" /* 14280 */;
import _modDef14281 from "module_14281" /* 14281 */;
import _modDef14282 from "module_14282" /* 14282 */;
import _modDef14283 from "module_14283" /* 14283 */;
import _modDef14284 from "module_14284" /* 14284 */;
import _modDef14285 from "module_14285" /* 14285 */;
import _modDef14286 from "module_14286" /* 14286 */;
import _modDef14287 from "module_14287" /* 14287 */;
import _modDef14288 from "module_14288" /* 14288 */;
import _modDef14289 from "module_14289" /* 14289 */;
import _modDef14290 from "module_14290" /* 14290 */;
import _modDef14291 from "module_14291" /* 14291 */;
import _modDef14292 from "module_14292" /* 14292 */;
import _modDef14293 from "module_14293" /* 14293 */;
import _modDef14294 from "module_14294" /* 14294 */;
import _modDef14295 from "module_14295" /* 14295 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14272, medium: _modDef14273, large: _modDef14274 };
const obj2 = { small: _modDef14272, medium: _modDef14273, large: _modDef14274 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14275, medium: _modDef14276, large: _modDef14277 };
const obj3 = { small: _modDef14275, medium: _modDef14276, large: _modDef14277 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14278, medium: _modDef14279, large: _modDef14280 };
const obj4 = { small: _modDef14278, medium: _modDef14279, large: _modDef14280 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14281, medium: _modDef14282, large: _modDef14283 };
const obj5 = { small: _modDef14281, medium: _modDef14282, large: _modDef14283 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14284, medium: _modDef14285, large: _modDef14286 };
const obj6 = { small: _modDef14284, medium: _modDef14285, large: _modDef14286 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14287, medium: _modDef14288, large: _modDef14289 };
const obj7 = { small: _modDef14287, medium: _modDef14288, large: _modDef14289 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14290, medium: _modDef14291, large: _modDef14292 };
const obj8 = { small: _modDef14290, medium: _modDef14291, large: _modDef14292 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14293, medium: _modDef14294, large: _modDef14295 };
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