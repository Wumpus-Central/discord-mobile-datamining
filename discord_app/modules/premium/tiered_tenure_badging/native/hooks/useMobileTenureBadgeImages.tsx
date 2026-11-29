// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef9827 from "../../../../../../_runtime/metro/09827__.js";
import _modDef9828 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef9829 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef9830 from "../../../../../../_runtime/metro/09830__.js";
import _modDef9831 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef9832 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef9833 from "../../../../../../_runtime/metro/09833__.js";
import _modDef9834 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef9835 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef9836 from "../../../../../../_runtime/metro/09836__.js";
import _modDef9837 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef9838 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef9839 from "../../../../../../_runtime/metro/09839__.js";
import _modDef9840 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef9841 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef9842 from "../../../../../../_runtime/metro/09842__.js";
import _modDef9843 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef9844 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef9845 from "../../../../../../_runtime/metro/09845__.js";
import _modDef9846 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef9847 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef9848 from "../../../../../../_runtime/metro/09848__.js";
import _modDef9849 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef9850 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef9827, medium: _modDef9828, large: _modDef9829 };
const obj2 = { small: _modDef9827, medium: _modDef9828, large: _modDef9829 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef9830, medium: _modDef9831, large: _modDef9832 };
const obj3 = { small: _modDef9830, medium: _modDef9831, large: _modDef9832 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef9833, medium: _modDef9834, large: _modDef9835 };
const obj4 = { small: _modDef9833, medium: _modDef9834, large: _modDef9835 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef9836, medium: _modDef9837, large: _modDef9838 };
const obj5 = { small: _modDef9836, medium: _modDef9837, large: _modDef9838 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef9839, medium: _modDef9840, large: _modDef9841 };
const obj6 = { small: _modDef9839, medium: _modDef9840, large: _modDef9841 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef9842, medium: _modDef9843, large: _modDef9844 };
const obj7 = { small: _modDef9842, medium: _modDef9843, large: _modDef9844 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef9845, medium: _modDef9846, large: _modDef9847 };
const obj8 = { small: _modDef9845, medium: _modDef9846, large: _modDef9847 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef9848, medium: _modDef9849, large: _modDef9850 };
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
