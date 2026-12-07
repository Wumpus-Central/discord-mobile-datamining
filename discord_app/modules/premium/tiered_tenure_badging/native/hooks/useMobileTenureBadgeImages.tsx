// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef13908 from "../../../../../../_runtime/metro/13908__.js";
import _modDef13909 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef13910 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef13911 from "../../../../../../_runtime/metro/13911__.js";
import _modDef13912 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef13913 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef13914 from "../../../../../../_runtime/metro/13914__.js";
import _modDef13915 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef13916 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef13917 from "../../../../../../_runtime/metro/13917__.js";
import _modDef13918 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef13919 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef13920 from "../../../../../../_runtime/metro/13920__.js";
import _modDef13921 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef13922 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef13923 from "../../../../../../_runtime/metro/13923__.js";
import _modDef13924 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef13925 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef13926 from "../../../../../../_runtime/metro/13926__.js";
import _modDef13927 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef13928 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef13929 from "../../../../../../_runtime/metro/13929__.js";
import _modDef13930 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef13931 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef13908, medium: _modDef13909, large: _modDef13910 };
const obj2 = { small: _modDef13908, medium: _modDef13909, large: _modDef13910 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef13911, medium: _modDef13912, large: _modDef13913 };
const obj3 = { small: _modDef13911, medium: _modDef13912, large: _modDef13913 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef13914, medium: _modDef13915, large: _modDef13916 };
const obj4 = { small: _modDef13914, medium: _modDef13915, large: _modDef13916 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef13917, medium: _modDef13918, large: _modDef13919 };
const obj5 = { small: _modDef13917, medium: _modDef13918, large: _modDef13919 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef13920, medium: _modDef13921, large: _modDef13922 };
const obj6 = { small: _modDef13920, medium: _modDef13921, large: _modDef13922 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef13923, medium: _modDef13924, large: _modDef13925 };
const obj7 = { small: _modDef13923, medium: _modDef13924, large: _modDef13925 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef13926, medium: _modDef13927, large: _modDef13928 };
const obj8 = { small: _modDef13926, medium: _modDef13927, large: _modDef13928 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef13929, medium: _modDef13930, large: _modDef13931 };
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
