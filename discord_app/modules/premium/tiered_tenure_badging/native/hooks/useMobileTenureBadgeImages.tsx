// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef14514 from "../../../../../../_runtime/metro/14514__.js";
import _modDef14515 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef14516 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef14517 from "../../../../../../_runtime/metro/14517__.js";
import _modDef14518 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef14519 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef14520 from "../../../../../../_runtime/metro/14520__.js";
import _modDef14521 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef14522 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef14523 from "../../../../../../_runtime/metro/14523__.js";
import _modDef14524 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef14525 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef14526 from "../../../../../../_runtime/metro/14526__.js";
import _modDef14527 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef14528 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef14529 from "../../../../../../_runtime/metro/14529__.js";
import _modDef14530 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef14531 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef14532 from "../../../../../../_runtime/metro/14532__.js";
import _modDef14533 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef14534 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef14535 from "../../../../../../_runtime/metro/14535__.js";
import _modDef14536 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef14537 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14514, medium: _modDef14515, large: _modDef14516 };
const obj2 = { small: _modDef14514, medium: _modDef14515, large: _modDef14516 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14517, medium: _modDef14518, large: _modDef14519 };
const obj3 = { small: _modDef14517, medium: _modDef14518, large: _modDef14519 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14520, medium: _modDef14521, large: _modDef14522 };
const obj4 = { small: _modDef14520, medium: _modDef14521, large: _modDef14522 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14523, medium: _modDef14524, large: _modDef14525 };
const obj5 = { small: _modDef14523, medium: _modDef14524, large: _modDef14525 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14526, medium: _modDef14527, large: _modDef14528 };
const obj6 = { small: _modDef14526, medium: _modDef14527, large: _modDef14528 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14529, medium: _modDef14530, large: _modDef14531 };
const obj7 = { small: _modDef14529, medium: _modDef14530, large: _modDef14531 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14532, medium: _modDef14533, large: _modDef14534 };
const obj8 = { small: _modDef14532, medium: _modDef14533, large: _modDef14534 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14535, medium: _modDef14536, large: _modDef14537 };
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
