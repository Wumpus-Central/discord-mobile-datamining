// === Module 14445: useMobileTenureBadgeImages ===

// Module 14445 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import _modDef14446 from "module_14446" /* 14446 */;
import _modDef14447 from "module_14447" /* 14447 */;
import _modDef14448 from "module_14448" /* 14448 */;
import _modDef14449 from "module_14449" /* 14449 */;
import _modDef14450 from "module_14450" /* 14450 */;
import _modDef14451 from "module_14451" /* 14451 */;
import _modDef14452 from "module_14452" /* 14452 */;
import _modDef14453 from "module_14453" /* 14453 */;
import _modDef14454 from "module_14454" /* 14454 */;
import _modDef14455 from "module_14455" /* 14455 */;
import _modDef14456 from "module_14456" /* 14456 */;
import _modDef14457 from "module_14457" /* 14457 */;
import _modDef14458 from "module_14458" /* 14458 */;
import _modDef14459 from "module_14459" /* 14459 */;
import _modDef14460 from "module_14460" /* 14460 */;
import _modDef14461 from "module_14461" /* 14461 */;
import _modDef14462 from "module_14462" /* 14462 */;
import _modDef14463 from "module_14463" /* 14463 */;
import _modDef14464 from "module_14464" /* 14464 */;
import _modDef14465 from "module_14465" /* 14465 */;
import _modDef14466 from "module_14466" /* 14466 */;
import _modDef14467 from "module_14467" /* 14467 */;
import _modDef14468 from "module_14468" /* 14468 */;
import _modDef14469 from "module_14469" /* 14469 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14446, medium: _modDef14447, large: _modDef14448 };
const obj2 = { small: _modDef14446, medium: _modDef14447, large: _modDef14448 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14449, medium: _modDef14450, large: _modDef14451 };
const obj3 = { small: _modDef14449, medium: _modDef14450, large: _modDef14451 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14452, medium: _modDef14453, large: _modDef14454 };
const obj4 = { small: _modDef14452, medium: _modDef14453, large: _modDef14454 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14455, medium: _modDef14456, large: _modDef14457 };
const obj5 = { small: _modDef14455, medium: _modDef14456, large: _modDef14457 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14458, medium: _modDef14459, large: _modDef14460 };
const obj6 = { small: _modDef14458, medium: _modDef14459, large: _modDef14460 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14461, medium: _modDef14462, large: _modDef14463 };
const obj7 = { small: _modDef14461, medium: _modDef14462, large: _modDef14463 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14464, medium: _modDef14465, large: _modDef14466 };
const obj8 = { small: _modDef14464, medium: _modDef14465, large: _modDef14466 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14467, medium: _modDef14468, large: _modDef14469 };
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