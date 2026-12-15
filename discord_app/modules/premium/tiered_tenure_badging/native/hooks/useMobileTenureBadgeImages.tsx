// === Module 14127: useMobileTenureBadgeImages ===

// Module 14127 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import _modDef14128 from "module_14128" /* 14128 */;
import _modDef14129 from "module_14129" /* 14129 */;
import _modDef14130 from "module_14130" /* 14130 */;
import _modDef14131 from "module_14131" /* 14131 */;
import _modDef14132 from "module_14132" /* 14132 */;
import _modDef14133 from "module_14133" /* 14133 */;
import _modDef14134 from "module_14134" /* 14134 */;
import _modDef14135 from "module_14135" /* 14135 */;
import _modDef14136 from "module_14136" /* 14136 */;
import _modDef14137 from "module_14137" /* 14137 */;
import _modDef14138 from "module_14138" /* 14138 */;
import _modDef14139 from "module_14139" /* 14139 */;
import _modDef14140 from "module_14140" /* 14140 */;
import _modDef14141 from "module_14141" /* 14141 */;
import _modDef14142 from "module_14142" /* 14142 */;
import _modDef14143 from "module_14143" /* 14143 */;
import _modDef14144 from "module_14144" /* 14144 */;
import _modDef14145 from "module_14145" /* 14145 */;
import _modDef14146 from "module_14146" /* 14146 */;
import _modDef14147 from "module_14147" /* 14147 */;
import _modDef14148 from "module_14148" /* 14148 */;
import _modDef14149 from "module_14149" /* 14149 */;
import _modDef14150 from "module_14150" /* 14150 */;
import _modDef14151 from "module_14151" /* 14151 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14128, medium: _modDef14129, large: _modDef14130 };
const obj2 = { small: _modDef14128, medium: _modDef14129, large: _modDef14130 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14131, medium: _modDef14132, large: _modDef14133 };
const obj3 = { small: _modDef14131, medium: _modDef14132, large: _modDef14133 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14134, medium: _modDef14135, large: _modDef14136 };
const obj4 = { small: _modDef14134, medium: _modDef14135, large: _modDef14136 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14137, medium: _modDef14138, large: _modDef14139 };
const obj5 = { small: _modDef14137, medium: _modDef14138, large: _modDef14139 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14140, medium: _modDef14141, large: _modDef14142 };
const obj6 = { small: _modDef14140, medium: _modDef14141, large: _modDef14142 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14143, medium: _modDef14144, large: _modDef14145 };
const obj7 = { small: _modDef14143, medium: _modDef14144, large: _modDef14145 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14146, medium: _modDef14147, large: _modDef14148 };
const obj8 = { small: _modDef14146, medium: _modDef14147, large: _modDef14148 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14149, medium: _modDef14150, large: _modDef14151 };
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