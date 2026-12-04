// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef13801 from "../../../../../../_runtime/metro/13801__.js";
import _modDef13802 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef13803 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef13804 from "../../../../../../_runtime/metro/13804__.js";
import _modDef13805 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef13806 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef13807 from "../../../../../../_runtime/metro/13807__.js";
import _modDef13808 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef13809 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef13810 from "../../../../../../_runtime/metro/13810__.js";
import _modDef13811 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef13812 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef13813 from "../../../../../../_runtime/metro/13813__.js";
import _modDef13814 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef13815 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef13816 from "../../../../../../_runtime/metro/13816__.js";
import _modDef13817 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef13818 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef13819 from "../../../../../../_runtime/metro/13819__.js";
import _modDef13820 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef13821 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef13822 from "../../../../../../_runtime/metro/13822__.js";
import _modDef13823 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef13824 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef13801, medium: _modDef13802, large: _modDef13803 };
const obj2 = { small: _modDef13801, medium: _modDef13802, large: _modDef13803 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef13804, medium: _modDef13805, large: _modDef13806 };
const obj3 = { small: _modDef13804, medium: _modDef13805, large: _modDef13806 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef13807, medium: _modDef13808, large: _modDef13809 };
const obj4 = { small: _modDef13807, medium: _modDef13808, large: _modDef13809 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef13810, medium: _modDef13811, large: _modDef13812 };
const obj5 = { small: _modDef13810, medium: _modDef13811, large: _modDef13812 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef13813, medium: _modDef13814, large: _modDef13815 };
const obj6 = { small: _modDef13813, medium: _modDef13814, large: _modDef13815 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef13816, medium: _modDef13817, large: _modDef13818 };
const obj7 = { small: _modDef13816, medium: _modDef13817, large: _modDef13818 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef13819, medium: _modDef13820, large: _modDef13821 };
const obj8 = { small: _modDef13819, medium: _modDef13820, large: _modDef13821 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef13822, medium: _modDef13823, large: _modDef13824 };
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
