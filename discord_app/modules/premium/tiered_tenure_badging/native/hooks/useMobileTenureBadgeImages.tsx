// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef14446 from "../../../../../../_runtime/metro/14446__.js";
import _modDef14447 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef14448 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef14449 from "../../../../../../_runtime/metro/14449__.js";
import _modDef14450 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef14451 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef14452 from "../../../../../../_runtime/metro/14452__.js";
import _modDef14453 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef14454 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef14455 from "../../../../../../_runtime/metro/14455__.js";
import _modDef14456 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef14457 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef14458 from "../../../../../../_runtime/metro/14458__.js";
import _modDef14459 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef14460 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef14461 from "../../../../../../_runtime/metro/14461__.js";
import _modDef14462 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef14463 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef14464 from "../../../../../../_runtime/metro/14464__.js";
import _modDef14465 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef14466 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef14467 from "../../../../../../_runtime/metro/14467__.js";
import _modDef14468 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef14469 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14446, medium: _modDef14447, large: _modDef14448 };
const obj2 = { small: _modDef14446, medium: _modDef14447, large: _modDef14448 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14449, medium: _modDef14450, large: _modDef14451 };
const obj3 = { small: _modDef14449, medium: _modDef14450, large: _modDef14451 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14452, medium: _modDef14453, large: _modDef14454 };
const obj4 = { small: _modDef14452, medium: _modDef14453, large: _modDef14454 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14455, medium: _modDef14456, large: _modDef14457 };
const obj5 = { small: _modDef14455, medium: _modDef14456, large: _modDef14457 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14458, medium: _modDef14459, large: _modDef14460 };
const obj6 = { small: _modDef14458, medium: _modDef14459, large: _modDef14460 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14461, medium: _modDef14462, large: _modDef14463 };
const obj7 = { small: _modDef14461, medium: _modDef14462, large: _modDef14463 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14464, medium: _modDef14465, large: _modDef14466 };
const obj8 = { small: _modDef14464, medium: _modDef14465, large: _modDef14466 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14467, medium: _modDef14468, large: _modDef14469 };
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
