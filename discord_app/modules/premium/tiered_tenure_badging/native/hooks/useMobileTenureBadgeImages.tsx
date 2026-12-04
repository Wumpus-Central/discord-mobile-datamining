// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef13800 from "../../../../../../_runtime/metro/13800__.js";
import _modDef13801 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef13802 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef13803 from "../../../../../../_runtime/metro/13803__.js";
import _modDef13804 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef13805 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef13806 from "../../../../../../_runtime/metro/13806__.js";
import _modDef13807 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef13808 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef13809 from "../../../../../../_runtime/metro/13809__.js";
import _modDef13810 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef13811 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef13812 from "../../../../../../_runtime/metro/13812__.js";
import _modDef13813 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef13814 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef13815 from "../../../../../../_runtime/metro/13815__.js";
import _modDef13816 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef13817 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef13818 from "../../../../../../_runtime/metro/13818__.js";
import _modDef13819 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef13820 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef13821 from "../../../../../../_runtime/metro/13821__.js";
import _modDef13822 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef13823 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef13800, medium: _modDef13801, large: _modDef13802 };
const obj2 = { small: _modDef13800, medium: _modDef13801, large: _modDef13802 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef13803, medium: _modDef13804, large: _modDef13805 };
const obj3 = { small: _modDef13803, medium: _modDef13804, large: _modDef13805 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef13806, medium: _modDef13807, large: _modDef13808 };
const obj4 = { small: _modDef13806, medium: _modDef13807, large: _modDef13808 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef13809, medium: _modDef13810, large: _modDef13811 };
const obj5 = { small: _modDef13809, medium: _modDef13810, large: _modDef13811 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef13812, medium: _modDef13813, large: _modDef13814 };
const obj6 = { small: _modDef13812, medium: _modDef13813, large: _modDef13814 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef13815, medium: _modDef13816, large: _modDef13817 };
const obj7 = { small: _modDef13815, medium: _modDef13816, large: _modDef13817 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef13818, medium: _modDef13819, large: _modDef13820 };
const obj8 = { small: _modDef13818, medium: _modDef13819, large: _modDef13820 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef13821, medium: _modDef13822, large: _modDef13823 };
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
