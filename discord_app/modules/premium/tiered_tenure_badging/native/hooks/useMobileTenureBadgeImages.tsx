// === Module 14531: useMobileTenureBadgeImages ===

// Module 14531 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import _modDef14532 from "module_14532" /* 14532 */;
import _modDef14533 from "module_14533" /* 14533 */;
import _modDef14534 from "module_14534" /* 14534 */;
import _modDef14535 from "module_14535" /* 14535 */;
import _modDef14536 from "module_14536" /* 14536 */;
import _modDef14537 from "module_14537" /* 14537 */;
import _modDef14538 from "module_14538" /* 14538 */;
import _modDef14539 from "module_14539" /* 14539 */;
import _modDef14540 from "module_14540" /* 14540 */;
import _modDef14541 from "module_14541" /* 14541 */;
import _modDef14542 from "module_14542" /* 14542 */;
import _modDef14543 from "module_14543" /* 14543 */;
import _modDef14544 from "module_14544" /* 14544 */;
import _modDef14545 from "module_14545" /* 14545 */;
import _modDef14546 from "module_14546" /* 14546 */;
import _modDef14547 from "module_14547" /* 14547 */;
import _modDef14548 from "module_14548" /* 14548 */;
import _modDef14549 from "module_14549" /* 14549 */;
import _modDef14550 from "module_14550" /* 14550 */;
import _modDef14551 from "module_14551" /* 14551 */;
import _modDef14552 from "module_14552" /* 14552 */;
import _modDef14553 from "module_14553" /* 14553 */;
import _modDef14554 from "module_14554" /* 14554 */;
import _modDef14555 from "module_14555" /* 14555 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14532, medium: _modDef14533, large: _modDef14534 };
const obj2 = { small: _modDef14532, medium: _modDef14533, large: _modDef14534 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14535, medium: _modDef14536, large: _modDef14537 };
const obj3 = { small: _modDef14535, medium: _modDef14536, large: _modDef14537 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14538, medium: _modDef14539, large: _modDef14540 };
const obj4 = { small: _modDef14538, medium: _modDef14539, large: _modDef14540 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14541, medium: _modDef14542, large: _modDef14543 };
const obj5 = { small: _modDef14541, medium: _modDef14542, large: _modDef14543 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14544, medium: _modDef14545, large: _modDef14546 };
const obj6 = { small: _modDef14544, medium: _modDef14545, large: _modDef14546 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14547, medium: _modDef14548, large: _modDef14549 };
const obj7 = { small: _modDef14547, medium: _modDef14548, large: _modDef14549 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14550, medium: _modDef14551, large: _modDef14552 };
const obj8 = { small: _modDef14550, medium: _modDef14551, large: _modDef14552 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14553, medium: _modDef14554, large: _modDef14555 };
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