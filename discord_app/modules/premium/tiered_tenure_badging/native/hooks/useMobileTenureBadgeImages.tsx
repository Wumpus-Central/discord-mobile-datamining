// === Module 14513: useMobileTenureBadgeImages ===

// Module 14513 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import _modDef14514 from "module_14514" /* 14514 */;
import _modDef14515 from "module_14515" /* 14515 */;
import _modDef14516 from "module_14516" /* 14516 */;
import _modDef14517 from "module_14517" /* 14517 */;
import _modDef14518 from "module_14518" /* 14518 */;
import _modDef14519 from "module_14519" /* 14519 */;
import _modDef14520 from "module_14520" /* 14520 */;
import _modDef14521 from "module_14521" /* 14521 */;
import _modDef14522 from "module_14522" /* 14522 */;
import _modDef14523 from "module_14523" /* 14523 */;
import _modDef14524 from "module_14524" /* 14524 */;
import _modDef14525 from "module_14525" /* 14525 */;
import _modDef14526 from "module_14526" /* 14526 */;
import _modDef14527 from "module_14527" /* 14527 */;
import _modDef14528 from "module_14528" /* 14528 */;
import _modDef14529 from "module_14529" /* 14529 */;
import _modDef14530 from "module_14530" /* 14530 */;
import _modDef14531 from "module_14531" /* 14531 */;
import _modDef14532 from "module_14532" /* 14532 */;
import _modDef14533 from "module_14533" /* 14533 */;
import _modDef14534 from "module_14534" /* 14534 */;
import _modDef14535 from "module_14535" /* 14535 */;
import _modDef14536 from "module_14536" /* 14536 */;
import _modDef14537 from "module_14537" /* 14537 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14514, medium: _modDef14515, large: _modDef14516 };
const obj2 = { small: _modDef14514, medium: _modDef14515, large: _modDef14516 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14517, medium: _modDef14518, large: _modDef14519 };
const obj3 = { small: _modDef14517, medium: _modDef14518, large: _modDef14519 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14520, medium: _modDef14521, large: _modDef14522 };
const obj4 = { small: _modDef14520, medium: _modDef14521, large: _modDef14522 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14523, medium: _modDef14524, large: _modDef14525 };
const obj5 = { small: _modDef14523, medium: _modDef14524, large: _modDef14525 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14526, medium: _modDef14527, large: _modDef14528 };
const obj6 = { small: _modDef14526, medium: _modDef14527, large: _modDef14528 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14529, medium: _modDef14530, large: _modDef14531 };
const obj7 = { small: _modDef14529, medium: _modDef14530, large: _modDef14531 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14532, medium: _modDef14533, large: _modDef14534 };
const obj8 = { small: _modDef14532, medium: _modDef14533, large: _modDef14534 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14535, medium: _modDef14536, large: _modDef14537 };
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