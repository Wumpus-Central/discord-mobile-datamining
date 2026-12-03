// === Module 13734: useMobileTenureBadgeImages ===

// Module 13734 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1390 */;
import _modDef13735 from "module_13735" /* 13735 */;
import _modDef13736 from "module_13736" /* 13736 */;
import _modDef13737 from "module_13737" /* 13737 */;
import _modDef13738 from "module_13738" /* 13738 */;
import _modDef13739 from "module_13739" /* 13739 */;
import _modDef13740 from "module_13740" /* 13740 */;
import _modDef13741 from "module_13741" /* 13741 */;
import _modDef13742 from "module_13742" /* 13742 */;
import _modDef13743 from "module_13743" /* 13743 */;
import _modDef13744 from "module_13744" /* 13744 */;
import _modDef13745 from "module_13745" /* 13745 */;
import _modDef13746 from "module_13746" /* 13746 */;
import _modDef13747 from "module_13747" /* 13747 */;
import _modDef13748 from "module_13748" /* 13748 */;
import _modDef13749 from "module_13749" /* 13749 */;
import _modDef13750 from "module_13750" /* 13750 */;
import _modDef13751 from "module_13751" /* 13751 */;
import _modDef13752 from "module_13752" /* 13752 */;
import _modDef13753 from "module_13753" /* 13753 */;
import _modDef13754 from "module_13754" /* 13754 */;
import _modDef13755 from "module_13755" /* 13755 */;
import _modDef13756 from "module_13756" /* 13756 */;
import _modDef13757 from "module_13757" /* 13757 */;
import _modDef13758 from "module_13758" /* 13758 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef13735, medium: _modDef13736, large: _modDef13737 };
const obj2 = { small: _modDef13735, medium: _modDef13736, large: _modDef13737 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef13738, medium: _modDef13739, large: _modDef13740 };
const obj3 = { small: _modDef13738, medium: _modDef13739, large: _modDef13740 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef13741, medium: _modDef13742, large: _modDef13743 };
const obj4 = { small: _modDef13741, medium: _modDef13742, large: _modDef13743 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef13744, medium: _modDef13745, large: _modDef13746 };
const obj5 = { small: _modDef13744, medium: _modDef13745, large: _modDef13746 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef13747, medium: _modDef13748, large: _modDef13749 };
const obj6 = { small: _modDef13747, medium: _modDef13748, large: _modDef13749 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef13750, medium: _modDef13751, large: _modDef13752 };
const obj7 = { small: _modDef13750, medium: _modDef13751, large: _modDef13752 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef13753, medium: _modDef13754, large: _modDef13755 };
const obj8 = { small: _modDef13753, medium: _modDef13754, large: _modDef13755 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef13756, medium: _modDef13757, large: _modDef13758 };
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