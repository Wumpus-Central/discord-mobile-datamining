// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef14049 from "../../../../../../_runtime/metro/14049__.js";
import _modDef14050 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef14051 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef14052 from "../../../../../../_runtime/metro/14052__.js";
import _modDef14053 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef14054 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef14055 from "../../../../../../_runtime/metro/14055__.js";
import _modDef14056 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef14057 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef14058 from "../../../../../../_runtime/metro/14058__.js";
import _modDef14059 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef14060 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef14061 from "../../../../../../_runtime/metro/14061__.js";
import _modDef14062 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef14063 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef14064 from "../../../../../../_runtime/metro/14064__.js";
import _modDef14065 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef14066 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef14067 from "../../../../../../_runtime/metro/14067__.js";
import _modDef14068 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef14069 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef14070 from "../../../../../../_runtime/metro/14070__.js";
import _modDef14071 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef14072 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14049, medium: _modDef14050, large: _modDef14051 };
const obj2 = { small: _modDef14049, medium: _modDef14050, large: _modDef14051 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14052, medium: _modDef14053, large: _modDef14054 };
const obj3 = { small: _modDef14052, medium: _modDef14053, large: _modDef14054 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14055, medium: _modDef14056, large: _modDef14057 };
const obj4 = { small: _modDef14055, medium: _modDef14056, large: _modDef14057 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14058, medium: _modDef14059, large: _modDef14060 };
const obj5 = { small: _modDef14058, medium: _modDef14059, large: _modDef14060 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14061, medium: _modDef14062, large: _modDef14063 };
const obj6 = { small: _modDef14061, medium: _modDef14062, large: _modDef14063 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14064, medium: _modDef14065, large: _modDef14066 };
const obj7 = { small: _modDef14064, medium: _modDef14065, large: _modDef14066 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14067, medium: _modDef14068, large: _modDef14069 };
const obj8 = { small: _modDef14067, medium: _modDef14068, large: _modDef14069 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14070, medium: _modDef14071, large: _modDef14072 };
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
