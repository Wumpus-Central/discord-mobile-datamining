// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef14054 from "../../../../../../_runtime/metro/14054__.js";
import _modDef14055 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef14056 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef14057 from "../../../../../../_runtime/metro/14057__.js";
import _modDef14058 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef14059 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef14060 from "../../../../../../_runtime/metro/14060__.js";
import _modDef14061 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef14062 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef14063 from "../../../../../../_runtime/metro/14063__.js";
import _modDef14064 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef14065 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef14066 from "../../../../../../_runtime/metro/14066__.js";
import _modDef14067 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef14068 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef14069 from "../../../../../../_runtime/metro/14069__.js";
import _modDef14070 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef14071 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef14072 from "../../../../../../_runtime/metro/14072__.js";
import _modDef14073 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef14074 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef14075 from "../../../../../../_runtime/metro/14075__.js";
import _modDef14076 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef14077 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14054, medium: _modDef14055, large: _modDef14056 };
const obj2 = { small: _modDef14054, medium: _modDef14055, large: _modDef14056 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14057, medium: _modDef14058, large: _modDef14059 };
const obj3 = { small: _modDef14057, medium: _modDef14058, large: _modDef14059 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14060, medium: _modDef14061, large: _modDef14062 };
const obj4 = { small: _modDef14060, medium: _modDef14061, large: _modDef14062 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14063, medium: _modDef14064, large: _modDef14065 };
const obj5 = { small: _modDef14063, medium: _modDef14064, large: _modDef14065 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14066, medium: _modDef14067, large: _modDef14068 };
const obj6 = { small: _modDef14066, medium: _modDef14067, large: _modDef14068 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14069, medium: _modDef14070, large: _modDef14071 };
const obj7 = { small: _modDef14069, medium: _modDef14070, large: _modDef14071 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14072, medium: _modDef14073, large: _modDef14074 };
const obj8 = { small: _modDef14072, medium: _modDef14073, large: _modDef14074 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14075, medium: _modDef14076, large: _modDef14077 };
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
