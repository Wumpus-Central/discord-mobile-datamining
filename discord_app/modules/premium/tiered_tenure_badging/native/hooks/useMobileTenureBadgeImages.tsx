// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef14173 from "../../../../../../_runtime/metro/14173__.js";
import _modDef14174 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef14175 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef14176 from "../../../../../../_runtime/metro/14176__.js";
import _modDef14177 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef14178 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef14179 from "../../../../../../_runtime/metro/14179__.js";
import _modDef14180 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef14181 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef14182 from "../../../../../../_runtime/metro/14182__.js";
import _modDef14183 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef14184 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef14185 from "../../../../../../_runtime/metro/14185__.js";
import _modDef14186 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef14187 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef14188 from "../../../../../../_runtime/metro/14188__.js";
import _modDef14189 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef14190 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef14191 from "../../../../../../_runtime/metro/14191__.js";
import _modDef14192 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef14193 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef14194 from "../../../../../../_runtime/metro/14194__.js";
import _modDef14195 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef14196 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14173, medium: _modDef14174, large: _modDef14175 };
const obj2 = { small: _modDef14173, medium: _modDef14174, large: _modDef14175 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14176, medium: _modDef14177, large: _modDef14178 };
const obj3 = { small: _modDef14176, medium: _modDef14177, large: _modDef14178 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14179, medium: _modDef14180, large: _modDef14181 };
const obj4 = { small: _modDef14179, medium: _modDef14180, large: _modDef14181 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14182, medium: _modDef14183, large: _modDef14184 };
const obj5 = { small: _modDef14182, medium: _modDef14183, large: _modDef14184 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14185, medium: _modDef14186, large: _modDef14187 };
const obj6 = { small: _modDef14185, medium: _modDef14186, large: _modDef14187 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14188, medium: _modDef14189, large: _modDef14190 };
const obj7 = { small: _modDef14188, medium: _modDef14189, large: _modDef14190 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14191, medium: _modDef14192, large: _modDef14193 };
const obj8 = { small: _modDef14191, medium: _modDef14192, large: _modDef14193 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14194, medium: _modDef14195, large: _modDef14196 };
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
