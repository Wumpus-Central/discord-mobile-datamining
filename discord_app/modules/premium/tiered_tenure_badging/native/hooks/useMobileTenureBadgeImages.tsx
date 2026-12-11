// === Module 13996: useMobileTenureBadgeImages ===

// Module 13996 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import _modDef13997 from "module_13997" /* 13997 */;
import _modDef13998 from "module_13998" /* 13998 */;
import _modDef13999 from "module_13999" /* 13999 */;
import _modDef14000 from "module_14000" /* 14000 */;
import _modDef14001 from "module_14001" /* 14001 */;
import _modDef14002 from "module_14002" /* 14002 */;
import _modDef14003 from "module_14003" /* 14003 */;
import _modDef14004 from "module_14004" /* 14004 */;
import _modDef14005 from "module_14005" /* 14005 */;
import _modDef14006 from "module_14006" /* 14006 */;
import _modDef14007 from "module_14007" /* 14007 */;
import _modDef14008 from "module_14008" /* 14008 */;
import _modDef14009 from "module_14009" /* 14009 */;
import _modDef14010 from "module_14010" /* 14010 */;
import _modDef14011 from "module_14011" /* 14011 */;
import _modDef14012 from "module_14012" /* 14012 */;
import _modDef14013 from "module_14013" /* 14013 */;
import _modDef14014 from "module_14014" /* 14014 */;
import _modDef14015 from "module_14015" /* 14015 */;
import _modDef14016 from "module_14016" /* 14016 */;
import _modDef14017 from "module_14017" /* 14017 */;
import _modDef14018 from "module_14018" /* 14018 */;
import _modDef14019 from "module_14019" /* 14019 */;
import _modDef14020 from "module_14020" /* 14020 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef13997, medium: _modDef13998, large: _modDef13999 };
const obj2 = { small: _modDef13997, medium: _modDef13998, large: _modDef13999 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14000, medium: _modDef14001, large: _modDef14002 };
const obj3 = { small: _modDef14000, medium: _modDef14001, large: _modDef14002 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14003, medium: _modDef14004, large: _modDef14005 };
const obj4 = { small: _modDef14003, medium: _modDef14004, large: _modDef14005 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14006, medium: _modDef14007, large: _modDef14008 };
const obj5 = { small: _modDef14006, medium: _modDef14007, large: _modDef14008 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14009, medium: _modDef14010, large: _modDef14011 };
const obj6 = { small: _modDef14009, medium: _modDef14010, large: _modDef14011 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14012, medium: _modDef14013, large: _modDef14014 };
const obj7 = { small: _modDef14012, medium: _modDef14013, large: _modDef14014 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14015, medium: _modDef14016, large: _modDef14017 };
const obj8 = { small: _modDef14015, medium: _modDef14016, large: _modDef14017 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14018, medium: _modDef14019, large: _modDef14020 };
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