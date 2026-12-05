// === Module 13863: useMobileTenureBadgeImages ===

// Module 13863 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import _modDef13864 from "module_13864" /* 13864 */;
import _modDef13865 from "module_13865" /* 13865 */;
import _modDef13866 from "module_13866" /* 13866 */;
import _modDef13867 from "module_13867" /* 13867 */;
import _modDef13868 from "module_13868" /* 13868 */;
import _modDef13869 from "module_13869" /* 13869 */;
import _modDef13870 from "module_13870" /* 13870 */;
import _modDef13871 from "module_13871" /* 13871 */;
import _modDef13872 from "module_13872" /* 13872 */;
import _modDef13873 from "module_13873" /* 13873 */;
import _modDef13874 from "module_13874" /* 13874 */;
import _modDef13875 from "module_13875" /* 13875 */;
import _modDef13876 from "module_13876" /* 13876 */;
import _modDef13877 from "module_13877" /* 13877 */;
import _modDef13878 from "module_13878" /* 13878 */;
import _modDef13879 from "module_13879" /* 13879 */;
import _modDef13880 from "module_13880" /* 13880 */;
import _modDef13881 from "module_13881" /* 13881 */;
import _modDef13882 from "module_13882" /* 13882 */;
import _modDef13883 from "module_13883" /* 13883 */;
import _modDef13884 from "module_13884" /* 13884 */;
import _modDef13885 from "module_13885" /* 13885 */;
import _modDef13886 from "module_13886" /* 13886 */;
import _modDef13887 from "module_13887" /* 13887 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef13864, medium: _modDef13865, large: _modDef13866 };
const obj2 = { small: _modDef13864, medium: _modDef13865, large: _modDef13866 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef13867, medium: _modDef13868, large: _modDef13869 };
const obj3 = { small: _modDef13867, medium: _modDef13868, large: _modDef13869 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef13870, medium: _modDef13871, large: _modDef13872 };
const obj4 = { small: _modDef13870, medium: _modDef13871, large: _modDef13872 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef13873, medium: _modDef13874, large: _modDef13875 };
const obj5 = { small: _modDef13873, medium: _modDef13874, large: _modDef13875 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef13876, medium: _modDef13877, large: _modDef13878 };
const obj6 = { small: _modDef13876, medium: _modDef13877, large: _modDef13878 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef13879, medium: _modDef13880, large: _modDef13881 };
const obj7 = { small: _modDef13879, medium: _modDef13880, large: _modDef13881 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef13882, medium: _modDef13883, large: _modDef13884 };
const obj8 = { small: _modDef13882, medium: _modDef13883, large: _modDef13884 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef13885, medium: _modDef13886, large: _modDef13887 };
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