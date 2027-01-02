// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef14630 from "../../../../../../_runtime/metro/14630__.js";
import _modDef14631 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef14632 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef14633 from "../../../../../../_runtime/metro/14633__.js";
import _modDef14634 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef14635 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef14636 from "../../../../../../_runtime/metro/14636__.js";
import _modDef14637 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef14638 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef14639 from "../../../../../../_runtime/metro/14639__.js";
import _modDef14640 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef14641 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef14642 from "../../../../../../_runtime/metro/14642__.js";
import _modDef14643 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef14644 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef14645 from "../../../../../../_runtime/metro/14645__.js";
import _modDef14646 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef14647 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef14648 from "../../../../../../_runtime/metro/14648__.js";
import _modDef14649 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef14650 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef14651 from "../../../../../../_runtime/metro/14651__.js";
import _modDef14652 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef14653 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14630, medium: _modDef14631, large: _modDef14632 };
const obj2 = { small: _modDef14630, medium: _modDef14631, large: _modDef14632 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14633, medium: _modDef14634, large: _modDef14635 };
const obj3 = { small: _modDef14633, medium: _modDef14634, large: _modDef14635 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14636, medium: _modDef14637, large: _modDef14638 };
const obj4 = { small: _modDef14636, medium: _modDef14637, large: _modDef14638 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14639, medium: _modDef14640, large: _modDef14641 };
const obj5 = { small: _modDef14639, medium: _modDef14640, large: _modDef14641 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14642, medium: _modDef14643, large: _modDef14644 };
const obj6 = { small: _modDef14642, medium: _modDef14643, large: _modDef14644 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14645, medium: _modDef14646, large: _modDef14647 };
const obj7 = { small: _modDef14645, medium: _modDef14646, large: _modDef14647 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14648, medium: _modDef14649, large: _modDef14650 };
const obj8 = { small: _modDef14648, medium: _modDef14649, large: _modDef14650 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14651, medium: _modDef14652, large: _modDef14653 };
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
