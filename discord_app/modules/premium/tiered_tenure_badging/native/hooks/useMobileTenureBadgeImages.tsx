// === Module 14172: useMobileTenureBadgeImages ===

// Module 14172 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1393 */;
import _modDef14173 from "module_14173" /* 14173 */;
import _modDef14174 from "module_14174" /* 14174 */;
import _modDef14175 from "module_14175" /* 14175 */;
import _modDef14176 from "module_14176" /* 14176 */;
import _modDef14177 from "module_14177" /* 14177 */;
import _modDef14178 from "module_14178" /* 14178 */;
import _modDef14179 from "module_14179" /* 14179 */;
import _modDef14180 from "module_14180" /* 14180 */;
import _modDef14181 from "module_14181" /* 14181 */;
import _modDef14182 from "module_14182" /* 14182 */;
import _modDef14183 from "module_14183" /* 14183 */;
import _modDef14184 from "module_14184" /* 14184 */;
import _modDef14185 from "module_14185" /* 14185 */;
import _modDef14186 from "module_14186" /* 14186 */;
import _modDef14187 from "module_14187" /* 14187 */;
import _modDef14188 from "module_14188" /* 14188 */;
import _modDef14189 from "module_14189" /* 14189 */;
import _modDef14190 from "module_14190" /* 14190 */;
import _modDef14191 from "module_14191" /* 14191 */;
import _modDef14192 from "module_14192" /* 14192 */;
import _modDef14193 from "module_14193" /* 14193 */;
import _modDef14194 from "module_14194" /* 14194 */;
import _modDef14195 from "module_14195" /* 14195 */;
import _modDef14196 from "module_14196" /* 14196 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14173, medium: _modDef14174, large: _modDef14175 };
const obj2 = { small: _modDef14173, medium: _modDef14174, large: _modDef14175 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14176, medium: _modDef14177, large: _modDef14178 };
const obj3 = { small: _modDef14176, medium: _modDef14177, large: _modDef14178 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14179, medium: _modDef14180, large: _modDef14181 };
const obj4 = { small: _modDef14179, medium: _modDef14180, large: _modDef14181 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14182, medium: _modDef14183, large: _modDef14184 };
const obj5 = { small: _modDef14182, medium: _modDef14183, large: _modDef14184 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14185, medium: _modDef14186, large: _modDef14187 };
const obj6 = { small: _modDef14185, medium: _modDef14186, large: _modDef14187 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14188, medium: _modDef14189, large: _modDef14190 };
const obj7 = { small: _modDef14188, medium: _modDef14189, large: _modDef14190 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14191, medium: _modDef14192, large: _modDef14193 };
const obj8 = { small: _modDef14191, medium: _modDef14192, large: _modDef14193 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14194, medium: _modDef14195, large: _modDef14196 };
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