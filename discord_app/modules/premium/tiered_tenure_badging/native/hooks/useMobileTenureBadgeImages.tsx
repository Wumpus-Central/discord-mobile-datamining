// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef14318 from "../../../../../../_runtime/metro/14318__.js";
import _modDef14319 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef14320 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef14321 from "../../../../../../_runtime/metro/14321__.js";
import _modDef14322 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef14323 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef14324 from "../../../../../../_runtime/metro/14324__.js";
import _modDef14325 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef14326 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef14327 from "../../../../../../_runtime/metro/14327__.js";
import _modDef14328 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef14329 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef14330 from "../../../../../../_runtime/metro/14330__.js";
import _modDef14331 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef14332 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef14333 from "../../../../../../_runtime/metro/14333__.js";
import _modDef14334 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef14335 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef14336 from "../../../../../../_runtime/metro/14336__.js";
import _modDef14337 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef14338 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef14339 from "../../../../../../_runtime/metro/14339__.js";
import _modDef14340 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef14341 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14318, medium: _modDef14319, large: _modDef14320 };
const obj2 = { small: _modDef14318, medium: _modDef14319, large: _modDef14320 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14321, medium: _modDef14322, large: _modDef14323 };
const obj3 = { small: _modDef14321, medium: _modDef14322, large: _modDef14323 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14324, medium: _modDef14325, large: _modDef14326 };
const obj4 = { small: _modDef14324, medium: _modDef14325, large: _modDef14326 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14327, medium: _modDef14328, large: _modDef14329 };
const obj5 = { small: _modDef14327, medium: _modDef14328, large: _modDef14329 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14330, medium: _modDef14331, large: _modDef14332 };
const obj6 = { small: _modDef14330, medium: _modDef14331, large: _modDef14332 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14333, medium: _modDef14334, large: _modDef14335 };
const obj7 = { small: _modDef14333, medium: _modDef14334, large: _modDef14335 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14336, medium: _modDef14337, large: _modDef14338 };
const obj8 = { small: _modDef14336, medium: _modDef14337, large: _modDef14338 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14339, medium: _modDef14340, large: _modDef14341 };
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
