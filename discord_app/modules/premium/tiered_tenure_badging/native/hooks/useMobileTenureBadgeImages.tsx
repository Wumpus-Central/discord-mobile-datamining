// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef14128 from "../../../../../../_runtime/metro/14128__.js";
import _modDef14129 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef14130 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef14131 from "../../../../../../_runtime/metro/14131__.js";
import _modDef14132 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef14133 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef14134 from "../../../../../../_runtime/metro/14134__.js";
import _modDef14135 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef14136 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef14137 from "../../../../../../_runtime/metro/14137__.js";
import _modDef14138 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef14139 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef14140 from "../../../../../../_runtime/metro/14140__.js";
import _modDef14141 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef14142 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef14143 from "../../../../../../_runtime/metro/14143__.js";
import _modDef14144 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef14145 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef14146 from "../../../../../../_runtime/metro/14146__.js";
import _modDef14147 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef14148 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef14149 from "../../../../../../_runtime/metro/14149__.js";
import _modDef14150 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef14151 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14128, medium: _modDef14129, large: _modDef14130 };
const obj2 = { small: _modDef14128, medium: _modDef14129, large: _modDef14130 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14131, medium: _modDef14132, large: _modDef14133 };
const obj3 = { small: _modDef14131, medium: _modDef14132, large: _modDef14133 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14134, medium: _modDef14135, large: _modDef14136 };
const obj4 = { small: _modDef14134, medium: _modDef14135, large: _modDef14136 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14137, medium: _modDef14138, large: _modDef14139 };
const obj5 = { small: _modDef14137, medium: _modDef14138, large: _modDef14139 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14140, medium: _modDef14141, large: _modDef14142 };
const obj6 = { small: _modDef14140, medium: _modDef14141, large: _modDef14142 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14143, medium: _modDef14144, large: _modDef14145 };
const obj7 = { small: _modDef14143, medium: _modDef14144, large: _modDef14145 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14146, medium: _modDef14147, large: _modDef14148 };
const obj8 = { small: _modDef14146, medium: _modDef14147, large: _modDef14148 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14149, medium: _modDef14150, large: _modDef14151 };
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
