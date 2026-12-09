// === Module 13939: useMobileTenureBadgeImages ===

// Module 13939 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import _modDef13940 from "module_13940" /* 13940 */;
import _modDef13941 from "module_13941" /* 13941 */;
import _modDef13942 from "module_13942" /* 13942 */;
import _modDef13943 from "module_13943" /* 13943 */;
import _modDef13944 from "module_13944" /* 13944 */;
import _modDef13945 from "module_13945" /* 13945 */;
import _modDef13946 from "module_13946" /* 13946 */;
import _modDef13947 from "module_13947" /* 13947 */;
import _modDef13948 from "module_13948" /* 13948 */;
import _modDef13949 from "module_13949" /* 13949 */;
import _modDef13950 from "module_13950" /* 13950 */;
import _modDef13951 from "module_13951" /* 13951 */;
import _modDef13952 from "module_13952" /* 13952 */;
import _modDef13953 from "module_13953" /* 13953 */;
import _modDef13954 from "module_13954" /* 13954 */;
import _modDef13955 from "module_13955" /* 13955 */;
import _modDef13956 from "module_13956" /* 13956 */;
import _modDef13957 from "module_13957" /* 13957 */;
import _modDef13958 from "module_13958" /* 13958 */;
import _modDef13959 from "module_13959" /* 13959 */;
import _modDef13960 from "module_13960" /* 13960 */;
import _modDef13961 from "module_13961" /* 13961 */;
import _modDef13962 from "module_13962" /* 13962 */;
import _modDef13963 from "module_13963" /* 13963 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef13940, medium: _modDef13941, large: _modDef13942 };
const obj2 = { small: _modDef13940, medium: _modDef13941, large: _modDef13942 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef13943, medium: _modDef13944, large: _modDef13945 };
const obj3 = { small: _modDef13943, medium: _modDef13944, large: _modDef13945 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef13946, medium: _modDef13947, large: _modDef13948 };
const obj4 = { small: _modDef13946, medium: _modDef13947, large: _modDef13948 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef13949, medium: _modDef13950, large: _modDef13951 };
const obj5 = { small: _modDef13949, medium: _modDef13950, large: _modDef13951 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef13952, medium: _modDef13953, large: _modDef13954 };
const obj6 = { small: _modDef13952, medium: _modDef13953, large: _modDef13954 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef13955, medium: _modDef13956, large: _modDef13957 };
const obj7 = { small: _modDef13955, medium: _modDef13956, large: _modDef13957 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef13958, medium: _modDef13959, large: _modDef13960 };
const obj8 = { small: _modDef13958, medium: _modDef13959, large: _modDef13960 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef13961, medium: _modDef13962, large: _modDef13963 };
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