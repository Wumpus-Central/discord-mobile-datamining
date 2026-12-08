// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef13916 from "../../../../../../_runtime/metro/13916__.js";
import _modDef13917 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef13918 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef13919 from "../../../../../../_runtime/metro/13919__.js";
import _modDef13920 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef13921 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef13922 from "../../../../../../_runtime/metro/13922__.js";
import _modDef13923 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef13924 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef13925 from "../../../../../../_runtime/metro/13925__.js";
import _modDef13926 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef13927 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef13928 from "../../../../../../_runtime/metro/13928__.js";
import _modDef13929 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef13930 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef13931 from "../../../../../../_runtime/metro/13931__.js";
import _modDef13932 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef13933 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef13934 from "../../../../../../_runtime/metro/13934__.js";
import _modDef13935 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef13936 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef13937 from "../../../../../../_runtime/metro/13937__.js";
import _modDef13938 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef13939 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef13916, medium: _modDef13917, large: _modDef13918 };
const obj2 = { small: _modDef13916, medium: _modDef13917, large: _modDef13918 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef13919, medium: _modDef13920, large: _modDef13921 };
const obj3 = { small: _modDef13919, medium: _modDef13920, large: _modDef13921 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef13922, medium: _modDef13923, large: _modDef13924 };
const obj4 = { small: _modDef13922, medium: _modDef13923, large: _modDef13924 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef13925, medium: _modDef13926, large: _modDef13927 };
const obj5 = { small: _modDef13925, medium: _modDef13926, large: _modDef13927 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef13928, medium: _modDef13929, large: _modDef13930 };
const obj6 = { small: _modDef13928, medium: _modDef13929, large: _modDef13930 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef13931, medium: _modDef13932, large: _modDef13933 };
const obj7 = { small: _modDef13931, medium: _modDef13932, large: _modDef13933 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef13934, medium: _modDef13935, large: _modDef13936 };
const obj8 = { small: _modDef13934, medium: _modDef13935, large: _modDef13936 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef13937, medium: _modDef13938, large: _modDef13939 };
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
