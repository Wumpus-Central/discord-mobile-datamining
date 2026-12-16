// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef14137 from "../../../../../../_runtime/metro/14137__.js";
import _modDef14138 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef14139 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef14140 from "../../../../../../_runtime/metro/14140__.js";
import _modDef14141 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef14142 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef14143 from "../../../../../../_runtime/metro/14143__.js";
import _modDef14144 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef14145 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef14146 from "../../../../../../_runtime/metro/14146__.js";
import _modDef14147 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef14148 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef14149 from "../../../../../../_runtime/metro/14149__.js";
import _modDef14150 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef14151 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef14152 from "../../../../../../_runtime/metro/14152__.js";
import _modDef14153 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef14154 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef14155 from "../../../../../../_runtime/metro/14155__.js";
import _modDef14156 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef14157 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef14158 from "../../../../../../_runtime/metro/14158__.js";
import _modDef14159 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef14160 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14137, medium: _modDef14138, large: _modDef14139 };
const obj2 = { small: _modDef14137, medium: _modDef14138, large: _modDef14139 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14140, medium: _modDef14141, large: _modDef14142 };
const obj3 = { small: _modDef14140, medium: _modDef14141, large: _modDef14142 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14143, medium: _modDef14144, large: _modDef14145 };
const obj4 = { small: _modDef14143, medium: _modDef14144, large: _modDef14145 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14146, medium: _modDef14147, large: _modDef14148 };
const obj5 = { small: _modDef14146, medium: _modDef14147, large: _modDef14148 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14149, medium: _modDef14150, large: _modDef14151 };
const obj6 = { small: _modDef14149, medium: _modDef14150, large: _modDef14151 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14152, medium: _modDef14153, large: _modDef14154 };
const obj7 = { small: _modDef14152, medium: _modDef14153, large: _modDef14154 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14155, medium: _modDef14156, large: _modDef14157 };
const obj8 = { small: _modDef14155, medium: _modDef14156, large: _modDef14157 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14158, medium: _modDef14159, large: _modDef14160 };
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
