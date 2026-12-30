// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef14532 from "../../../../../../_runtime/metro/14532__.js";
import _modDef14533 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef14534 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef14535 from "../../../../../../_runtime/metro/14535__.js";
import _modDef14536 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef14537 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef14538 from "../../../../../../_runtime/metro/14538__.js";
import _modDef14539 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef14540 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef14541 from "../../../../../../_runtime/metro/14541__.js";
import _modDef14542 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef14543 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef14544 from "../../../../../../_runtime/metro/14544__.js";
import _modDef14545 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef14546 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef14547 from "../../../../../../_runtime/metro/14547__.js";
import _modDef14548 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef14549 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef14550 from "../../../../../../_runtime/metro/14550__.js";
import _modDef14551 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef14552 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef14553 from "../../../../../../_runtime/metro/14553__.js";
import _modDef14554 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef14555 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14532, medium: _modDef14533, large: _modDef14534 };
const obj2 = { small: _modDef14532, medium: _modDef14533, large: _modDef14534 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14535, medium: _modDef14536, large: _modDef14537 };
const obj3 = { small: _modDef14535, medium: _modDef14536, large: _modDef14537 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14538, medium: _modDef14539, large: _modDef14540 };
const obj4 = { small: _modDef14538, medium: _modDef14539, large: _modDef14540 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14541, medium: _modDef14542, large: _modDef14543 };
const obj5 = { small: _modDef14541, medium: _modDef14542, large: _modDef14543 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14544, medium: _modDef14545, large: _modDef14546 };
const obj6 = { small: _modDef14544, medium: _modDef14545, large: _modDef14546 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14547, medium: _modDef14548, large: _modDef14549 };
const obj7 = { small: _modDef14547, medium: _modDef14548, large: _modDef14549 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14550, medium: _modDef14551, large: _modDef14552 };
const obj8 = { small: _modDef14550, medium: _modDef14551, large: _modDef14552 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14553, medium: _modDef14554, large: _modDef14555 };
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
