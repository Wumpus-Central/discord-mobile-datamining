// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef14272 from "../../../../../../_runtime/metro/14272__.js";
import _modDef14273 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef14274 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef14275 from "../../../../../../_runtime/metro/14275__.js";
import _modDef14276 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef14277 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef14278 from "../../../../../../_runtime/metro/14278__.js";
import _modDef14279 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef14280 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef14281 from "../../../../../../_runtime/metro/14281__.js";
import _modDef14282 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef14283 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef14284 from "../../../../../../_runtime/metro/14284__.js";
import _modDef14285 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef14286 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef14287 from "../../../../../../_runtime/metro/14287__.js";
import _modDef14288 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef14289 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef14290 from "../../../../../../_runtime/metro/14290__.js";
import _modDef14291 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef14292 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef14293 from "../../../../../../_runtime/metro/14293__.js";
import _modDef14294 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef14295 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14272, medium: _modDef14273, large: _modDef14274 };
const obj2 = { small: _modDef14272, medium: _modDef14273, large: _modDef14274 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14275, medium: _modDef14276, large: _modDef14277 };
const obj3 = { small: _modDef14275, medium: _modDef14276, large: _modDef14277 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14278, medium: _modDef14279, large: _modDef14280 };
const obj4 = { small: _modDef14278, medium: _modDef14279, large: _modDef14280 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14281, medium: _modDef14282, large: _modDef14283 };
const obj5 = { small: _modDef14281, medium: _modDef14282, large: _modDef14283 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14284, medium: _modDef14285, large: _modDef14286 };
const obj6 = { small: _modDef14284, medium: _modDef14285, large: _modDef14286 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14287, medium: _modDef14288, large: _modDef14289 };
const obj7 = { small: _modDef14287, medium: _modDef14288, large: _modDef14289 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14290, medium: _modDef14291, large: _modDef14292 };
const obj8 = { small: _modDef14290, medium: _modDef14291, large: _modDef14292 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14293, medium: _modDef14294, large: _modDef14295 };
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
