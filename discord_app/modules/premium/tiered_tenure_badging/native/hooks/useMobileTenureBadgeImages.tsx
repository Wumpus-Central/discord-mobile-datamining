// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef14626 from "../../../../../../_runtime/metro/14626__.js";
import _modDef14627 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef14628 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef14629 from "../../../../../../_runtime/metro/14629__.js";
import _modDef14630 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef14631 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef14632 from "../../../../../../_runtime/metro/14632__.js";
import _modDef14633 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef14634 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef14635 from "../../../../../../_runtime/metro/14635__.js";
import _modDef14636 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef14637 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef14638 from "../../../../../../_runtime/metro/14638__.js";
import _modDef14639 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef14640 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef14641 from "../../../../../../_runtime/metro/14641__.js";
import _modDef14642 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef14643 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef14644 from "../../../../../../_runtime/metro/14644__.js";
import _modDef14645 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef14646 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef14647 from "../../../../../../_runtime/metro/14647__.js";
import _modDef14648 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef14649 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14626, medium: _modDef14627, large: _modDef14628 };
const obj2 = { small: _modDef14626, medium: _modDef14627, large: _modDef14628 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14629, medium: _modDef14630, large: _modDef14631 };
const obj3 = { small: _modDef14629, medium: _modDef14630, large: _modDef14631 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14632, medium: _modDef14633, large: _modDef14634 };
const obj4 = { small: _modDef14632, medium: _modDef14633, large: _modDef14634 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14635, medium: _modDef14636, large: _modDef14637 };
const obj5 = { small: _modDef14635, medium: _modDef14636, large: _modDef14637 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14638, medium: _modDef14639, large: _modDef14640 };
const obj6 = { small: _modDef14638, medium: _modDef14639, large: _modDef14640 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14641, medium: _modDef14642, large: _modDef14643 };
const obj7 = { small: _modDef14641, medium: _modDef14642, large: _modDef14643 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14644, medium: _modDef14645, large: _modDef14646 };
const obj8 = { small: _modDef14644, medium: _modDef14645, large: _modDef14646 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14647, medium: _modDef14648, large: _modDef14649 };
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
