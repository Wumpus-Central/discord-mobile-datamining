// === Module 13800: useMobileTenureBadgeImages ===

// Module 13800 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import _modDef13801 from "module_13801" /* 13801 */;
import _modDef13802 from "module_13802" /* 13802 */;
import _modDef13803 from "module_13803" /* 13803 */;
import _modDef13804 from "module_13804" /* 13804 */;
import _modDef13805 from "module_13805" /* 13805 */;
import _modDef13806 from "module_13806" /* 13806 */;
import _modDef13807 from "module_13807" /* 13807 */;
import _modDef13808 from "module_13808" /* 13808 */;
import _modDef13809 from "module_13809" /* 13809 */;
import _modDef13810 from "module_13810" /* 13810 */;
import _modDef13811 from "module_13811" /* 13811 */;
import _modDef13812 from "module_13812" /* 13812 */;
import _modDef13813 from "module_13813" /* 13813 */;
import _modDef13814 from "module_13814" /* 13814 */;
import _modDef13815 from "module_13815" /* 13815 */;
import _modDef13816 from "module_13816" /* 13816 */;
import _modDef13817 from "module_13817" /* 13817 */;
import _modDef13818 from "module_13818" /* 13818 */;
import _modDef13819 from "module_13819" /* 13819 */;
import _modDef13820 from "module_13820" /* 13820 */;
import _modDef13821 from "module_13821" /* 13821 */;
import _modDef13822 from "module_13822" /* 13822 */;
import _modDef13823 from "module_13823" /* 13823 */;
import _modDef13824 from "module_13824" /* 13824 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef13801, medium: _modDef13802, large: _modDef13803 };
const obj2 = { small: _modDef13801, medium: _modDef13802, large: _modDef13803 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef13804, medium: _modDef13805, large: _modDef13806 };
const obj3 = { small: _modDef13804, medium: _modDef13805, large: _modDef13806 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef13807, medium: _modDef13808, large: _modDef13809 };
const obj4 = { small: _modDef13807, medium: _modDef13808, large: _modDef13809 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef13810, medium: _modDef13811, large: _modDef13812 };
const obj5 = { small: _modDef13810, medium: _modDef13811, large: _modDef13812 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef13813, medium: _modDef13814, large: _modDef13815 };
const obj6 = { small: _modDef13813, medium: _modDef13814, large: _modDef13815 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef13816, medium: _modDef13817, large: _modDef13818 };
const obj7 = { small: _modDef13816, medium: _modDef13817, large: _modDef13818 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef13819, medium: _modDef13820, large: _modDef13821 };
const obj8 = { small: _modDef13819, medium: _modDef13820, large: _modDef13821 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef13822, medium: _modDef13823, large: _modDef13824 };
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