// === Module 14134: useMobileTenureBadgeImages ===

// Module 14134 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1392 */;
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
import _modDef14152 from "module_14152" /* 14152 */;
import _modDef14153 from "module_14153" /* 14153 */;
import _modDef14154 from "module_14154" /* 14154 */;
import _modDef14155 from "module_14155" /* 14155 */;
import _modDef14156 from "module_14156" /* 14156 */;
import _modDef14157 from "module_14157" /* 14157 */;
import _modDef14158 from "module_14158" /* 14158 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14135, medium: _modDef14136, large: _modDef14137 };
const obj2 = { small: _modDef14135, medium: _modDef14136, large: _modDef14137 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14138, medium: _modDef14139, large: _modDef14140 };
const obj3 = { small: _modDef14138, medium: _modDef14139, large: _modDef14140 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14141, medium: _modDef14142, large: _modDef14143 };
const obj4 = { small: _modDef14141, medium: _modDef14142, large: _modDef14143 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14144, medium: _modDef14145, large: _modDef14146 };
const obj5 = { small: _modDef14144, medium: _modDef14145, large: _modDef14146 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14147, medium: _modDef14148, large: _modDef14149 };
const obj6 = { small: _modDef14147, medium: _modDef14148, large: _modDef14149 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14150, medium: _modDef14151, large: _modDef14152 };
const obj7 = { small: _modDef14150, medium: _modDef14151, large: _modDef14152 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14153, medium: _modDef14154, large: _modDef14155 };
const obj8 = { small: _modDef14153, medium: _modDef14154, large: _modDef14155 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14156, medium: _modDef14157, large: _modDef14158 };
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