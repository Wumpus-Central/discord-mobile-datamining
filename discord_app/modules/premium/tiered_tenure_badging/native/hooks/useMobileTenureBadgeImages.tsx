// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef14204 from "../../../../../../_runtime/metro/14204__.js";
import _modDef14205 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef14206 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef14207 from "../../../../../../_runtime/metro/14207__.js";
import _modDef14208 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef14209 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef14210 from "../../../../../../_runtime/metro/14210__.js";
import _modDef14211 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef14212 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef14213 from "../../../../../../_runtime/metro/14213__.js";
import _modDef14214 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef14215 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef14216 from "../../../../../../_runtime/metro/14216__.js";
import _modDef14217 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef14218 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef14219 from "../../../../../../_runtime/metro/14219__.js";
import _modDef14220 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef14221 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef14222 from "../../../../../../_runtime/metro/14222__.js";
import _modDef14223 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef14224 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef14225 from "../../../../../../_runtime/metro/14225__.js";
import _modDef14226 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef14227 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14204, medium: _modDef14205, large: _modDef14206 };
const obj2 = { small: _modDef14204, medium: _modDef14205, large: _modDef14206 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14207, medium: _modDef14208, large: _modDef14209 };
const obj3 = { small: _modDef14207, medium: _modDef14208, large: _modDef14209 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14210, medium: _modDef14211, large: _modDef14212 };
const obj4 = { small: _modDef14210, medium: _modDef14211, large: _modDef14212 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14213, medium: _modDef14214, large: _modDef14215 };
const obj5 = { small: _modDef14213, medium: _modDef14214, large: _modDef14215 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14216, medium: _modDef14217, large: _modDef14218 };
const obj6 = { small: _modDef14216, medium: _modDef14217, large: _modDef14218 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14219, medium: _modDef14220, large: _modDef14221 };
const obj7 = { small: _modDef14219, medium: _modDef14220, large: _modDef14221 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14222, medium: _modDef14223, large: _modDef14224 };
const obj8 = { small: _modDef14222, medium: _modDef14223, large: _modDef14224 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14225, medium: _modDef14226, large: _modDef14227 };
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
