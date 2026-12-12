// === Module 14048: useMobileTenureBadgeImages ===

// Module 14048 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import _modDef14049 from "module_14049" /* 14049 */;
import _modDef14050 from "module_14050" /* 14050 */;
import _modDef14051 from "module_14051" /* 14051 */;
import _modDef14052 from "module_14052" /* 14052 */;
import _modDef14053 from "module_14053" /* 14053 */;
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
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14049, medium: _modDef14050, large: _modDef14051 };
const obj2 = { small: _modDef14049, medium: _modDef14050, large: _modDef14051 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14052, medium: _modDef14053, large: _modDef14054 };
const obj3 = { small: _modDef14052, medium: _modDef14053, large: _modDef14054 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14055, medium: _modDef14056, large: _modDef14057 };
const obj4 = { small: _modDef14055, medium: _modDef14056, large: _modDef14057 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14058, medium: _modDef14059, large: _modDef14060 };
const obj5 = { small: _modDef14058, medium: _modDef14059, large: _modDef14060 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14061, medium: _modDef14062, large: _modDef14063 };
const obj6 = { small: _modDef14061, medium: _modDef14062, large: _modDef14063 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14064, medium: _modDef14065, large: _modDef14066 };
const obj7 = { small: _modDef14064, medium: _modDef14065, large: _modDef14066 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14067, medium: _modDef14068, large: _modDef14069 };
const obj8 = { small: _modDef14067, medium: _modDef14068, large: _modDef14069 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14070, medium: _modDef14071, large: _modDef14072 };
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