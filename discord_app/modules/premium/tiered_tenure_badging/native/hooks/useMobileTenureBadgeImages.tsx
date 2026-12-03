// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef13735 from "../../../../../../_runtime/metro/13735__.js";
import _modDef13736 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef13737 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef13738 from "../../../../../../_runtime/metro/13738__.js";
import _modDef13739 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef13740 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef13741 from "../../../../../../_runtime/metro/13741__.js";
import _modDef13742 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef13743 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef13744 from "../../../../../../_runtime/metro/13744__.js";
import _modDef13745 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef13746 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef13747 from "../../../../../../_runtime/metro/13747__.js";
import _modDef13748 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef13749 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef13750 from "../../../../../../_runtime/metro/13750__.js";
import _modDef13751 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef13752 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef13753 from "../../../../../../_runtime/metro/13753__.js";
import _modDef13754 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef13755 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef13756 from "../../../../../../_runtime/metro/13756__.js";
import _modDef13757 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef13758 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef13735, medium: _modDef13736, large: _modDef13737 };
const obj2 = { small: _modDef13735, medium: _modDef13736, large: _modDef13737 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef13738, medium: _modDef13739, large: _modDef13740 };
const obj3 = { small: _modDef13738, medium: _modDef13739, large: _modDef13740 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef13741, medium: _modDef13742, large: _modDef13743 };
const obj4 = { small: _modDef13741, medium: _modDef13742, large: _modDef13743 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef13744, medium: _modDef13745, large: _modDef13746 };
const obj5 = { small: _modDef13744, medium: _modDef13745, large: _modDef13746 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef13747, medium: _modDef13748, large: _modDef13749 };
const obj6 = { small: _modDef13747, medium: _modDef13748, large: _modDef13749 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef13750, medium: _modDef13751, large: _modDef13752 };
const obj7 = { small: _modDef13750, medium: _modDef13751, large: _modDef13752 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef13753, medium: _modDef13754, large: _modDef13755 };
const obj8 = { small: _modDef13753, medium: _modDef13754, large: _modDef13755 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef13756, medium: _modDef13757, large: _modDef13758 };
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
