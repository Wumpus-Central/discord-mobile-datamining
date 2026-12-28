// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef14450 from "../../../../../../_runtime/metro/14450__.js";
import _modDef14451 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef14452 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef14453 from "../../../../../../_runtime/metro/14453__.js";
import _modDef14454 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef14455 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef14456 from "../../../../../../_runtime/metro/14456__.js";
import _modDef14457 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef14458 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef14459 from "../../../../../../_runtime/metro/14459__.js";
import _modDef14460 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef14461 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef14462 from "../../../../../../_runtime/metro/14462__.js";
import _modDef14463 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef14464 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef14465 from "../../../../../../_runtime/metro/14465__.js";
import _modDef14466 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef14467 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef14468 from "../../../../../../_runtime/metro/14468__.js";
import _modDef14469 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef14470 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef14471 from "../../../../../../_runtime/metro/14471__.js";
import _modDef14472 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef14473 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14450, medium: _modDef14451, large: _modDef14452 };
const obj2 = { small: _modDef14450, medium: _modDef14451, large: _modDef14452 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14453, medium: _modDef14454, large: _modDef14455 };
const obj3 = { small: _modDef14453, medium: _modDef14454, large: _modDef14455 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14456, medium: _modDef14457, large: _modDef14458 };
const obj4 = { small: _modDef14456, medium: _modDef14457, large: _modDef14458 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14459, medium: _modDef14460, large: _modDef14461 };
const obj5 = { small: _modDef14459, medium: _modDef14460, large: _modDef14461 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14462, medium: _modDef14463, large: _modDef14464 };
const obj6 = { small: _modDef14462, medium: _modDef14463, large: _modDef14464 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14465, medium: _modDef14466, large: _modDef14467 };
const obj7 = { small: _modDef14465, medium: _modDef14466, large: _modDef14467 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14468, medium: _modDef14469, large: _modDef14470 };
const obj8 = { small: _modDef14468, medium: _modDef14469, large: _modDef14470 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14471, medium: _modDef14472, large: _modDef14473 };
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
