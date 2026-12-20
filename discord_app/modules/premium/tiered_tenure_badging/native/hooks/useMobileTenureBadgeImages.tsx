// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef14273 from "../../../../../../_runtime/metro/14273__.js";
import _modDef14274 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef14275 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef14276 from "../../../../../../_runtime/metro/14276__.js";
import _modDef14277 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef14278 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef14279 from "../../../../../../_runtime/metro/14279__.js";
import _modDef14280 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef14281 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef14282 from "../../../../../../_runtime/metro/14282__.js";
import _modDef14283 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef14284 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef14285 from "../../../../../../_runtime/metro/14285__.js";
import _modDef14286 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef14287 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef14288 from "../../../../../../_runtime/metro/14288__.js";
import _modDef14289 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef14290 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef14291 from "../../../../../../_runtime/metro/14291__.js";
import _modDef14292 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef14293 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef14294 from "../../../../../../_runtime/metro/14294__.js";
import _modDef14295 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef14296 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14273, medium: _modDef14274, large: _modDef14275 };
const obj2 = { small: _modDef14273, medium: _modDef14274, large: _modDef14275 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14276, medium: _modDef14277, large: _modDef14278 };
const obj3 = { small: _modDef14276, medium: _modDef14277, large: _modDef14278 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14279, medium: _modDef14280, large: _modDef14281 };
const obj4 = { small: _modDef14279, medium: _modDef14280, large: _modDef14281 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14282, medium: _modDef14283, large: _modDef14284 };
const obj5 = { small: _modDef14282, medium: _modDef14283, large: _modDef14284 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14285, medium: _modDef14286, large: _modDef14287 };
const obj6 = { small: _modDef14285, medium: _modDef14286, large: _modDef14287 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14288, medium: _modDef14289, large: _modDef14290 };
const obj7 = { small: _modDef14288, medium: _modDef14289, large: _modDef14290 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14291, medium: _modDef14292, large: _modDef14293 };
const obj8 = { small: _modDef14291, medium: _modDef14292, large: _modDef14293 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14294, medium: _modDef14295, large: _modDef14296 };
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
