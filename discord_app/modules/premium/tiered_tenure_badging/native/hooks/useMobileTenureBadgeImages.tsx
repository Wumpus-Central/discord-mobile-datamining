// === Module 13979: useMobileTenureBadgeImages ===

// Module 13979 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import _modDef13980 from "module_13980" /* 13980 */;
import _modDef13981 from "module_13981" /* 13981 */;
import _modDef13982 from "module_13982" /* 13982 */;
import _modDef13983 from "module_13983" /* 13983 */;
import _modDef13984 from "module_13984" /* 13984 */;
import _modDef13985 from "module_13985" /* 13985 */;
import _modDef13986 from "module_13986" /* 13986 */;
import _modDef13987 from "module_13987" /* 13987 */;
import _modDef13988 from "module_13988" /* 13988 */;
import _modDef13989 from "module_13989" /* 13989 */;
import _modDef13990 from "module_13990" /* 13990 */;
import _modDef13991 from "module_13991" /* 13991 */;
import _modDef13992 from "module_13992" /* 13992 */;
import _modDef13993 from "module_13993" /* 13993 */;
import _modDef13994 from "module_13994" /* 13994 */;
import _modDef13995 from "module_13995" /* 13995 */;
import _modDef13996 from "module_13996" /* 13996 */;
import _modDef13997 from "module_13997" /* 13997 */;
import _modDef13998 from "module_13998" /* 13998 */;
import _modDef13999 from "module_13999" /* 13999 */;
import _modDef14000 from "module_14000" /* 14000 */;
import _modDef14001 from "module_14001" /* 14001 */;
import _modDef14002 from "module_14002" /* 14002 */;
import _modDef14003 from "module_14003" /* 14003 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef13980, medium: _modDef13981, large: _modDef13982 };
const obj2 = { small: _modDef13980, medium: _modDef13981, large: _modDef13982 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef13983, medium: _modDef13984, large: _modDef13985 };
const obj3 = { small: _modDef13983, medium: _modDef13984, large: _modDef13985 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef13986, medium: _modDef13987, large: _modDef13988 };
const obj4 = { small: _modDef13986, medium: _modDef13987, large: _modDef13988 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef13989, medium: _modDef13990, large: _modDef13991 };
const obj5 = { small: _modDef13989, medium: _modDef13990, large: _modDef13991 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef13992, medium: _modDef13993, large: _modDef13994 };
const obj6 = { small: _modDef13992, medium: _modDef13993, large: _modDef13994 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef13995, medium: _modDef13996, large: _modDef13997 };
const obj7 = { small: _modDef13995, medium: _modDef13996, large: _modDef13997 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef13998, medium: _modDef13999, large: _modDef14000 };
const obj8 = { small: _modDef13998, medium: _modDef13999, large: _modDef14000 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14001, medium: _modDef14002, large: _modDef14003 };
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