// === Module 13915: useMobileTenureBadgeImages ===

// Module 13915 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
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
import _modDef13932 from "module_13932" /* 13932 */;
import _modDef13933 from "module_13933" /* 13933 */;
import _modDef13934 from "module_13934" /* 13934 */;
import _modDef13935 from "module_13935" /* 13935 */;
import _modDef13936 from "module_13936" /* 13936 */;
import _modDef13937 from "module_13937" /* 13937 */;
import _modDef13938 from "module_13938" /* 13938 */;
import _modDef13939 from "module_13939" /* 13939 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef13916, medium: _modDef13917, large: _modDef13918 };
const obj2 = { small: _modDef13916, medium: _modDef13917, large: _modDef13918 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef13919, medium: _modDef13920, large: _modDef13921 };
const obj3 = { small: _modDef13919, medium: _modDef13920, large: _modDef13921 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef13922, medium: _modDef13923, large: _modDef13924 };
const obj4 = { small: _modDef13922, medium: _modDef13923, large: _modDef13924 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef13925, medium: _modDef13926, large: _modDef13927 };
const obj5 = { small: _modDef13925, medium: _modDef13926, large: _modDef13927 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef13928, medium: _modDef13929, large: _modDef13930 };
const obj6 = { small: _modDef13928, medium: _modDef13929, large: _modDef13930 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef13931, medium: _modDef13932, large: _modDef13933 };
const obj7 = { small: _modDef13931, medium: _modDef13932, large: _modDef13933 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef13934, medium: _modDef13935, large: _modDef13936 };
const obj8 = { small: _modDef13934, medium: _modDef13935, large: _modDef13936 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef13937, medium: _modDef13938, large: _modDef13939 };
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