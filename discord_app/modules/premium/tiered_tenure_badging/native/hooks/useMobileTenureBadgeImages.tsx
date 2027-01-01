// === Module 14625: useMobileTenureBadgeImages ===

// Module 14625 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import _modDef14626 from "module_14626" /* 14626 */;
import _modDef14627 from "module_14627" /* 14627 */;
import _modDef14628 from "module_14628" /* 14628 */;
import _modDef14629 from "module_14629" /* 14629 */;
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
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14626, medium: _modDef14627, large: _modDef14628 };
const obj2 = { small: _modDef14626, medium: _modDef14627, large: _modDef14628 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14629, medium: _modDef14630, large: _modDef14631 };
const obj3 = { small: _modDef14629, medium: _modDef14630, large: _modDef14631 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14632, medium: _modDef14633, large: _modDef14634 };
const obj4 = { small: _modDef14632, medium: _modDef14633, large: _modDef14634 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14635, medium: _modDef14636, large: _modDef14637 };
const obj5 = { small: _modDef14635, medium: _modDef14636, large: _modDef14637 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14638, medium: _modDef14639, large: _modDef14640 };
const obj6 = { small: _modDef14638, medium: _modDef14639, large: _modDef14640 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14641, medium: _modDef14642, large: _modDef14643 };
const obj7 = { small: _modDef14641, medium: _modDef14642, large: _modDef14643 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14644, medium: _modDef14645, large: _modDef14646 };
const obj8 = { small: _modDef14644, medium: _modDef14645, large: _modDef14646 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14647, medium: _modDef14648, large: _modDef14649 };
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