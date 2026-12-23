// === Module 14434: useMobileTenureBadgeImages ===

// Module 14434 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import _modDef14435 from "module_14435" /* 14435 */;
import _modDef14436 from "module_14436" /* 14436 */;
import _modDef14437 from "module_14437" /* 14437 */;
import _modDef14438 from "module_14438" /* 14438 */;
import _modDef14439 from "module_14439" /* 14439 */;
import _modDef14440 from "module_14440" /* 14440 */;
import _modDef14441 from "module_14441" /* 14441 */;
import _modDef14442 from "module_14442" /* 14442 */;
import _modDef14443 from "module_14443" /* 14443 */;
import _modDef14444 from "module_14444" /* 14444 */;
import _modDef14445 from "module_14445" /* 14445 */;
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
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14435, medium: _modDef14436, large: _modDef14437 };
const obj2 = { small: _modDef14435, medium: _modDef14436, large: _modDef14437 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14438, medium: _modDef14439, large: _modDef14440 };
const obj3 = { small: _modDef14438, medium: _modDef14439, large: _modDef14440 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14441, medium: _modDef14442, large: _modDef14443 };
const obj4 = { small: _modDef14441, medium: _modDef14442, large: _modDef14443 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14444, medium: _modDef14445, large: _modDef14446 };
const obj5 = { small: _modDef14444, medium: _modDef14445, large: _modDef14446 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14447, medium: _modDef14448, large: _modDef14449 };
const obj6 = { small: _modDef14447, medium: _modDef14448, large: _modDef14449 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14450, medium: _modDef14451, large: _modDef14452 };
const obj7 = { small: _modDef14450, medium: _modDef14451, large: _modDef14452 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14453, medium: _modDef14454, large: _modDef14455 };
const obj8 = { small: _modDef14453, medium: _modDef14454, large: _modDef14455 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14456, medium: _modDef14457, large: _modDef14458 };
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