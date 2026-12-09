// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef13940 from "../../../../../../_runtime/metro/13940__.js";
import _modDef13941 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef13942 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef13943 from "../../../../../../_runtime/metro/13943__.js";
import _modDef13944 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef13945 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef13946 from "../../../../../../_runtime/metro/13946__.js";
import _modDef13947 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef13948 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef13949 from "../../../../../../_runtime/metro/13949__.js";
import _modDef13950 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef13951 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef13952 from "../../../../../../_runtime/metro/13952__.js";
import _modDef13953 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef13954 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef13955 from "../../../../../../_runtime/metro/13955__.js";
import _modDef13956 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef13957 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef13958 from "../../../../../../_runtime/metro/13958__.js";
import _modDef13959 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef13960 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef13961 from "../../../../../../_runtime/metro/13961__.js";
import _modDef13962 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef13963 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef13940, medium: _modDef13941, large: _modDef13942 };
const obj2 = { small: _modDef13940, medium: _modDef13941, large: _modDef13942 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef13943, medium: _modDef13944, large: _modDef13945 };
const obj3 = { small: _modDef13943, medium: _modDef13944, large: _modDef13945 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef13946, medium: _modDef13947, large: _modDef13948 };
const obj4 = { small: _modDef13946, medium: _modDef13947, large: _modDef13948 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef13949, medium: _modDef13950, large: _modDef13951 };
const obj5 = { small: _modDef13949, medium: _modDef13950, large: _modDef13951 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef13952, medium: _modDef13953, large: _modDef13954 };
const obj6 = { small: _modDef13952, medium: _modDef13953, large: _modDef13954 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef13955, medium: _modDef13956, large: _modDef13957 };
const obj7 = { small: _modDef13955, medium: _modDef13956, large: _modDef13957 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef13958, medium: _modDef13959, large: _modDef13960 };
const obj8 = { small: _modDef13958, medium: _modDef13959, large: _modDef13960 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef13961, medium: _modDef13962, large: _modDef13963 };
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
