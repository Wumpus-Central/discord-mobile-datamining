// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef14435 from "../../../../../../_runtime/metro/14435__.js";
import _modDef14436 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef14437 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef14438 from "../../../../../../_runtime/metro/14438__.js";
import _modDef14439 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef14440 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef14441 from "../../../../../../_runtime/metro/14441__.js";
import _modDef14442 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef14443 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef14444 from "../../../../../../_runtime/metro/14444__.js";
import _modDef14445 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef14446 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef14447 from "../../../../../../_runtime/metro/14447__.js";
import _modDef14448 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef14449 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef14450 from "../../../../../../_runtime/metro/14450__.js";
import _modDef14451 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef14452 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef14453 from "../../../../../../_runtime/metro/14453__.js";
import _modDef14454 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef14455 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef14456 from "../../../../../../_runtime/metro/14456__.js";
import _modDef14457 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef14458 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14435, medium: _modDef14436, large: _modDef14437 };
const obj2 = { small: _modDef14435, medium: _modDef14436, large: _modDef14437 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14438, medium: _modDef14439, large: _modDef14440 };
const obj3 = { small: _modDef14438, medium: _modDef14439, large: _modDef14440 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14441, medium: _modDef14442, large: _modDef14443 };
const obj4 = { small: _modDef14441, medium: _modDef14442, large: _modDef14443 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14444, medium: _modDef14445, large: _modDef14446 };
const obj5 = { small: _modDef14444, medium: _modDef14445, large: _modDef14446 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14447, medium: _modDef14448, large: _modDef14449 };
const obj6 = { small: _modDef14447, medium: _modDef14448, large: _modDef14449 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14450, medium: _modDef14451, large: _modDef14452 };
const obj7 = { small: _modDef14450, medium: _modDef14451, large: _modDef14452 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14453, medium: _modDef14454, large: _modDef14455 };
const obj8 = { small: _modDef14453, medium: _modDef14454, large: _modDef14455 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14456, medium: _modDef14457, large: _modDef14458 };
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
