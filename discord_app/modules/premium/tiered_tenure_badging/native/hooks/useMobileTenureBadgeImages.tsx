// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef14613 from "../../../../../../_runtime/metro/14613__.js";
import _modDef14614 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef14615 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef14616 from "../../../../../../_runtime/metro/14616__.js";
import _modDef14617 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef14618 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef14619 from "../../../../../../_runtime/metro/14619__.js";
import _modDef14620 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef14621 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef14622 from "../../../../../../_runtime/metro/14622__.js";
import _modDef14623 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef14624 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef14625 from "../../../../../../_runtime/metro/14625__.js";
import _modDef14626 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef14627 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef14628 from "../../../../../../_runtime/metro/14628__.js";
import _modDef14629 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef14630 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef14631 from "../../../../../../_runtime/metro/14631__.js";
import _modDef14632 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef14633 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef14634 from "../../../../../../_runtime/metro/14634__.js";
import _modDef14635 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef14636 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14613, medium: _modDef14614, large: _modDef14615 };
const obj2 = { small: _modDef14613, medium: _modDef14614, large: _modDef14615 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14616, medium: _modDef14617, large: _modDef14618 };
const obj3 = { small: _modDef14616, medium: _modDef14617, large: _modDef14618 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14619, medium: _modDef14620, large: _modDef14621 };
const obj4 = { small: _modDef14619, medium: _modDef14620, large: _modDef14621 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14622, medium: _modDef14623, large: _modDef14624 };
const obj5 = { small: _modDef14622, medium: _modDef14623, large: _modDef14624 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14625, medium: _modDef14626, large: _modDef14627 };
const obj6 = { small: _modDef14625, medium: _modDef14626, large: _modDef14627 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14628, medium: _modDef14629, large: _modDef14630 };
const obj7 = { small: _modDef14628, medium: _modDef14629, large: _modDef14630 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14631, medium: _modDef14632, large: _modDef14633 };
const obj8 = { small: _modDef14631, medium: _modDef14632, large: _modDef14633 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14634, medium: _modDef14635, large: _modDef14636 };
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
