// === Module 14629: useMobileTenureBadgeImages ===

// Module 14629 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import _modDef14630 from "module_14630" /* 14630 */;
import _modDef14631 from "module_14631" /* 14631 */;
import _modDef14632 from "module_14632" /* 14632 */;
import _modDef14633 from "module_14633" /* 14633 */;
import _modDef14634 from "module_14634" /* 14634 */;
import _modDef14635 from "module_14635" /* 14635 */;
import _modDef14636 from "module_14636" /* 14636 */;
import _modDef14637 from "module_14637" /* 14637 */;
import _modDef14638 from "module_14638" /* 14638 */;
import _modDef14639 from "module_14639" /* 14639 */;
import _modDef14640 from "module_14640" /* 14640 */;
import _modDef14641 from "module_14641" /* 14641 */;
import _modDef14642 from "module_14642" /* 14642 */;
import _modDef14643 from "module_14643" /* 14643 */;
import _modDef14644 from "module_14644" /* 14644 */;
import _modDef14645 from "module_14645" /* 14645 */;
import _modDef14646 from "module_14646" /* 14646 */;
import _modDef14647 from "module_14647" /* 14647 */;
import _modDef14648 from "module_14648" /* 14648 */;
import _modDef14649 from "module_14649" /* 14649 */;
import _modDef14650 from "module_14650" /* 14650 */;
import _modDef14651 from "module_14651" /* 14651 */;
import _modDef14652 from "module_14652" /* 14652 */;
import _modDef14653 from "module_14653" /* 14653 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14630, medium: _modDef14631, large: _modDef14632 };
const obj2 = { small: _modDef14630, medium: _modDef14631, large: _modDef14632 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14633, medium: _modDef14634, large: _modDef14635 };
const obj3 = { small: _modDef14633, medium: _modDef14634, large: _modDef14635 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14636, medium: _modDef14637, large: _modDef14638 };
const obj4 = { small: _modDef14636, medium: _modDef14637, large: _modDef14638 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14639, medium: _modDef14640, large: _modDef14641 };
const obj5 = { small: _modDef14639, medium: _modDef14640, large: _modDef14641 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14642, medium: _modDef14643, large: _modDef14644 };
const obj6 = { small: _modDef14642, medium: _modDef14643, large: _modDef14644 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14645, medium: _modDef14646, large: _modDef14647 };
const obj7 = { small: _modDef14645, medium: _modDef14646, large: _modDef14647 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14648, medium: _modDef14649, large: _modDef14650 };
const obj8 = { small: _modDef14648, medium: _modDef14649, large: _modDef14650 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14651, medium: _modDef14652, large: _modDef14653 };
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