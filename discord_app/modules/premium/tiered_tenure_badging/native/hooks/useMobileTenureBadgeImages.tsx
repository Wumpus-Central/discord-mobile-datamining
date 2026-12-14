// === Module 14053: useMobileTenureBadgeImages ===

// Module 14053 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import _modDef14054 from "module_14054" /* 14054 */;
import _modDef14055 from "module_14055" /* 14055 */;
import _modDef14056 from "module_14056" /* 14056 */;
import _modDef14057 from "module_14057" /* 14057 */;
import _modDef14058 from "module_14058" /* 14058 */;
import _modDef14059 from "module_14059" /* 14059 */;
import _modDef14060 from "module_14060" /* 14060 */;
import _modDef14061 from "module_14061" /* 14061 */;
import _modDef14062 from "module_14062" /* 14062 */;
import _modDef14063 from "module_14063" /* 14063 */;
import _modDef14064 from "module_14064" /* 14064 */;
import _modDef14065 from "module_14065" /* 14065 */;
import _modDef14066 from "module_14066" /* 14066 */;
import _modDef14067 from "module_14067" /* 14067 */;
import _modDef14068 from "module_14068" /* 14068 */;
import _modDef14069 from "module_14069" /* 14069 */;
import _modDef14070 from "module_14070" /* 14070 */;
import _modDef14071 from "module_14071" /* 14071 */;
import _modDef14072 from "module_14072" /* 14072 */;
import _modDef14073 from "module_14073" /* 14073 */;
import _modDef14074 from "module_14074" /* 14074 */;
import _modDef14075 from "module_14075" /* 14075 */;
import _modDef14076 from "module_14076" /* 14076 */;
import _modDef14077 from "module_14077" /* 14077 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14054, medium: _modDef14055, large: _modDef14056 };
const obj2 = { small: _modDef14054, medium: _modDef14055, large: _modDef14056 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14057, medium: _modDef14058, large: _modDef14059 };
const obj3 = { small: _modDef14057, medium: _modDef14058, large: _modDef14059 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14060, medium: _modDef14061, large: _modDef14062 };
const obj4 = { small: _modDef14060, medium: _modDef14061, large: _modDef14062 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14063, medium: _modDef14064, large: _modDef14065 };
const obj5 = { small: _modDef14063, medium: _modDef14064, large: _modDef14065 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14066, medium: _modDef14067, large: _modDef14068 };
const obj6 = { small: _modDef14066, medium: _modDef14067, large: _modDef14068 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14069, medium: _modDef14070, large: _modDef14071 };
const obj7 = { small: _modDef14069, medium: _modDef14070, large: _modDef14071 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14072, medium: _modDef14073, large: _modDef14074 };
const obj8 = { small: _modDef14072, medium: _modDef14073, large: _modDef14074 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14075, medium: _modDef14076, large: _modDef14077 };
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