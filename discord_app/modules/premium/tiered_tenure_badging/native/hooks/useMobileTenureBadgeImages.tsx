// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef13864 from "../../../../../../_runtime/metro/13864__.js";
import _modDef13865 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef13866 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef13867 from "../../../../../../_runtime/metro/13867__.js";
import _modDef13868 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef13869 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef13870 from "../../../../../../_runtime/metro/13870__.js";
import _modDef13871 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef13872 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef13873 from "../../../../../../_runtime/metro/13873__.js";
import _modDef13874 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef13875 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef13876 from "../../../../../../_runtime/metro/13876__.js";
import _modDef13877 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef13878 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef13879 from "../../../../../../_runtime/metro/13879__.js";
import _modDef13880 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef13881 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef13882 from "../../../../../../_runtime/metro/13882__.js";
import _modDef13883 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef13884 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef13885 from "../../../../../../_runtime/metro/13885__.js";
import _modDef13886 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef13887 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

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
const result = size.fileFinishedImporting(
  "modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx",
);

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
