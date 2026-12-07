// === Module 13907: useMobileTenureBadgeImages ===

// Module 13907 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import _modDef13908 from "module_13908" /* 13908 */;
import _modDef13909 from "module_13909" /* 13909 */;
import _modDef13910 from "module_13910" /* 13910 */;
import _modDef13911 from "module_13911" /* 13911 */;
import _modDef13912 from "module_13912" /* 13912 */;
import _modDef13913 from "module_13913" /* 13913 */;
import _modDef13914 from "module_13914" /* 13914 */;
import _modDef13915 from "module_13915" /* 13915 */;
import _modDef13916 from "module_13916" /* 13916 */;
import _modDef13917 from "module_13917" /* 13917 */;
import _modDef13918 from "module_13918" /* 13918 */;
import _modDef13919 from "module_13919" /* 13919 */;
import _modDef13920 from "module_13920" /* 13920 */;
import _modDef13921 from "module_13921" /* 13921 */;
import _modDef13922 from "module_13922" /* 13922 */;
import _modDef13923 from "module_13923" /* 13923 */;
import _modDef13924 from "module_13924" /* 13924 */;
import _modDef13925 from "module_13925" /* 13925 */;
import _modDef13926 from "module_13926" /* 13926 */;
import _modDef13927 from "module_13927" /* 13927 */;
import _modDef13928 from "module_13928" /* 13928 */;
import _modDef13929 from "module_13929" /* 13929 */;
import _modDef13930 from "module_13930" /* 13930 */;
import _modDef13931 from "module_13931" /* 13931 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef13908, medium: _modDef13909, large: _modDef13910 };
const obj2 = { small: _modDef13908, medium: _modDef13909, large: _modDef13910 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef13911, medium: _modDef13912, large: _modDef13913 };
const obj3 = { small: _modDef13911, medium: _modDef13912, large: _modDef13913 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef13914, medium: _modDef13915, large: _modDef13916 };
const obj4 = { small: _modDef13914, medium: _modDef13915, large: _modDef13916 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef13917, medium: _modDef13918, large: _modDef13919 };
const obj5 = { small: _modDef13917, medium: _modDef13918, large: _modDef13919 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef13920, medium: _modDef13921, large: _modDef13922 };
const obj6 = { small: _modDef13920, medium: _modDef13921, large: _modDef13922 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef13923, medium: _modDef13924, large: _modDef13925 };
const obj7 = { small: _modDef13923, medium: _modDef13924, large: _modDef13925 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef13926, medium: _modDef13927, large: _modDef13928 };
const obj8 = { small: _modDef13926, medium: _modDef13927, large: _modDef13928 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef13929, medium: _modDef13930, large: _modDef13931 };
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