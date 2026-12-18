// === Module 14203: useMobileTenureBadgeImages ===

// Module 14203 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1393 */;
import _modDef14204 from "module_14204" /* 14204 */;
import _modDef14205 from "module_14205" /* 14205 */;
import _modDef14206 from "module_14206" /* 14206 */;
import _modDef14207 from "module_14207" /* 14207 */;
import _modDef14208 from "module_14208" /* 14208 */;
import _modDef14209 from "module_14209" /* 14209 */;
import _modDef14210 from "module_14210" /* 14210 */;
import _modDef14211 from "module_14211" /* 14211 */;
import _modDef14212 from "module_14212" /* 14212 */;
import _modDef14213 from "module_14213" /* 14213 */;
import _modDef14214 from "module_14214" /* 14214 */;
import _modDef14215 from "module_14215" /* 14215 */;
import _modDef14216 from "module_14216" /* 14216 */;
import _modDef14217 from "module_14217" /* 14217 */;
import _modDef14218 from "module_14218" /* 14218 */;
import _modDef14219 from "module_14219" /* 14219 */;
import _modDef14220 from "module_14220" /* 14220 */;
import _modDef14221 from "module_14221" /* 14221 */;
import _modDef14222 from "module_14222" /* 14222 */;
import _modDef14223 from "module_14223" /* 14223 */;
import _modDef14224 from "module_14224" /* 14224 */;
import _modDef14225 from "module_14225" /* 14225 */;
import _modDef14226 from "module_14226" /* 14226 */;
import _modDef14227 from "module_14227" /* 14227 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14204, medium: _modDef14205, large: _modDef14206 };
const obj2 = { small: _modDef14204, medium: _modDef14205, large: _modDef14206 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14207, medium: _modDef14208, large: _modDef14209 };
const obj3 = { small: _modDef14207, medium: _modDef14208, large: _modDef14209 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14210, medium: _modDef14211, large: _modDef14212 };
const obj4 = { small: _modDef14210, medium: _modDef14211, large: _modDef14212 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14213, medium: _modDef14214, large: _modDef14215 };
const obj5 = { small: _modDef14213, medium: _modDef14214, large: _modDef14215 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14216, medium: _modDef14217, large: _modDef14218 };
const obj6 = { small: _modDef14216, medium: _modDef14217, large: _modDef14218 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14219, medium: _modDef14220, large: _modDef14221 };
const obj7 = { small: _modDef14219, medium: _modDef14220, large: _modDef14221 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14222, medium: _modDef14223, large: _modDef14224 };
const obj8 = { small: _modDef14222, medium: _modDef14223, large: _modDef14224 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14225, medium: _modDef14226, large: _modDef14227 };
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