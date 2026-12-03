// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef13695 from "../../../../../../_runtime/metro/13695__.js";
import _modDef13696 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef13697 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef13698 from "../../../../../../_runtime/metro/13698__.js";
import _modDef13699 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef13700 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef13701 from "../../../../../../_runtime/metro/13701__.js";
import _modDef13702 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef13703 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef13704 from "../../../../../../_runtime/metro/13704__.js";
import _modDef13705 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef13706 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef13707 from "../../../../../../_runtime/metro/13707__.js";
import _modDef13708 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef13709 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef13710 from "../../../../../../_runtime/metro/13710__.js";
import _modDef13711 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef13712 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef13713 from "../../../../../../_runtime/metro/13713__.js";
import _modDef13714 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef13715 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef13716 from "../../../../../../_runtime/metro/13716__.js";
import _modDef13717 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef13718 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef13695, medium: _modDef13696, large: _modDef13697 };
const obj2 = { small: _modDef13695, medium: _modDef13696, large: _modDef13697 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef13698, medium: _modDef13699, large: _modDef13700 };
const obj3 = { small: _modDef13698, medium: _modDef13699, large: _modDef13700 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef13701, medium: _modDef13702, large: _modDef13703 };
const obj4 = { small: _modDef13701, medium: _modDef13702, large: _modDef13703 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef13704, medium: _modDef13705, large: _modDef13706 };
const obj5 = { small: _modDef13704, medium: _modDef13705, large: _modDef13706 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef13707, medium: _modDef13708, large: _modDef13709 };
const obj6 = { small: _modDef13707, medium: _modDef13708, large: _modDef13709 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef13710, medium: _modDef13711, large: _modDef13712 };
const obj7 = { small: _modDef13710, medium: _modDef13711, large: _modDef13712 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef13713, medium: _modDef13714, large: _modDef13715 };
const obj8 = { small: _modDef13713, medium: _modDef13714, large: _modDef13715 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef13716, medium: _modDef13717, large: _modDef13718 };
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
