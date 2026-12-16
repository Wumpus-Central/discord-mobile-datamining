// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef14135 from "../../../../../../_runtime/metro/14135__.js";
import _modDef14136 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef14137 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef14138 from "../../../../../../_runtime/metro/14138__.js";
import _modDef14139 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef14140 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef14141 from "../../../../../../_runtime/metro/14141__.js";
import _modDef14142 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef14143 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef14144 from "../../../../../../_runtime/metro/14144__.js";
import _modDef14145 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef14146 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef14147 from "../../../../../../_runtime/metro/14147__.js";
import _modDef14148 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef14149 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef14150 from "../../../../../../_runtime/metro/14150__.js";
import _modDef14151 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef14152 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef14153 from "../../../../../../_runtime/metro/14153__.js";
import _modDef14154 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef14155 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef14156 from "../../../../../../_runtime/metro/14156__.js";
import _modDef14157 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef14158 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14135, medium: _modDef14136, large: _modDef14137 };
const obj2 = { small: _modDef14135, medium: _modDef14136, large: _modDef14137 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14138, medium: _modDef14139, large: _modDef14140 };
const obj3 = { small: _modDef14138, medium: _modDef14139, large: _modDef14140 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14141, medium: _modDef14142, large: _modDef14143 };
const obj4 = { small: _modDef14141, medium: _modDef14142, large: _modDef14143 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14144, medium: _modDef14145, large: _modDef14146 };
const obj5 = { small: _modDef14144, medium: _modDef14145, large: _modDef14146 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14147, medium: _modDef14148, large: _modDef14149 };
const obj6 = { small: _modDef14147, medium: _modDef14148, large: _modDef14149 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14150, medium: _modDef14151, large: _modDef14152 };
const obj7 = { small: _modDef14150, medium: _modDef14151, large: _modDef14152 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14153, medium: _modDef14154, large: _modDef14155 };
const obj8 = { small: _modDef14153, medium: _modDef14154, large: _modDef14155 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14156, medium: _modDef14157, large: _modDef14158 };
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
