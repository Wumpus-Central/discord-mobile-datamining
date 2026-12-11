// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef13997 from "../../../../../../_runtime/metro/13997__.js";
import _modDef13998 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef13999 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef14000 from "../../../../../../_runtime/metro/14000__.js";
import _modDef14001 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef14002 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef14003 from "../../../../../../_runtime/metro/14003__.js";
import _modDef14004 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef14005 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef14006 from "../../../../../../_runtime/metro/14006__.js";
import _modDef14007 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef14008 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef14009 from "../../../../../../_runtime/metro/14009__.js";
import _modDef14010 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef14011 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef14012 from "../../../../../../_runtime/metro/14012__.js";
import _modDef14013 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef14014 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef14015 from "../../../../../../_runtime/metro/14015__.js";
import _modDef14016 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef14017 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef14018 from "../../../../../../_runtime/metro/14018__.js";
import _modDef14019 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef14020 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef13997, medium: _modDef13998, large: _modDef13999 };
const obj2 = { small: _modDef13997, medium: _modDef13998, large: _modDef13999 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14000, medium: _modDef14001, large: _modDef14002 };
const obj3 = { small: _modDef14000, medium: _modDef14001, large: _modDef14002 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14003, medium: _modDef14004, large: _modDef14005 };
const obj4 = { small: _modDef14003, medium: _modDef14004, large: _modDef14005 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14006, medium: _modDef14007, large: _modDef14008 };
const obj5 = { small: _modDef14006, medium: _modDef14007, large: _modDef14008 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14009, medium: _modDef14010, large: _modDef14011 };
const obj6 = { small: _modDef14009, medium: _modDef14010, large: _modDef14011 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14012, medium: _modDef14013, large: _modDef14014 };
const obj7 = { small: _modDef14012, medium: _modDef14013, large: _modDef14014 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14015, medium: _modDef14016, large: _modDef14017 };
const obj8 = { small: _modDef14015, medium: _modDef14016, large: _modDef14017 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14018, medium: _modDef14019, large: _modDef14020 };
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
