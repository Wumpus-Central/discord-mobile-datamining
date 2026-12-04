// === Module 13799: useMobileTenureBadgeImages ===

// Module 13799 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import _modDef13800 from "module_13800" /* 13800 */;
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
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef13800, medium: _modDef13801, large: _modDef13802 };
const obj2 = { small: _modDef13800, medium: _modDef13801, large: _modDef13802 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef13803, medium: _modDef13804, large: _modDef13805 };
const obj3 = { small: _modDef13803, medium: _modDef13804, large: _modDef13805 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef13806, medium: _modDef13807, large: _modDef13808 };
const obj4 = { small: _modDef13806, medium: _modDef13807, large: _modDef13808 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef13809, medium: _modDef13810, large: _modDef13811 };
const obj5 = { small: _modDef13809, medium: _modDef13810, large: _modDef13811 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef13812, medium: _modDef13813, large: _modDef13814 };
const obj6 = { small: _modDef13812, medium: _modDef13813, large: _modDef13814 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef13815, medium: _modDef13816, large: _modDef13817 };
const obj7 = { small: _modDef13815, medium: _modDef13816, large: _modDef13817 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef13818, medium: _modDef13819, large: _modDef13820 };
const obj8 = { small: _modDef13818, medium: _modDef13819, large: _modDef13820 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef13821, medium: _modDef13822, large: _modDef13823 };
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