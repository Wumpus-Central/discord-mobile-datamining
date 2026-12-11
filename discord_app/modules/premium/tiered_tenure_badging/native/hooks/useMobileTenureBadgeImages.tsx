// discord_app/modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx
import PremiumConstants from "../../../PremiumConstants.tsx";
import _modDef13980 from "../../../../../../_runtime/metro/13980__.js";
import _modDef13981 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_medium.png.js";
import _modDef13982 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_bronze_badge_large.png.js";
import _modDef13983 from "../../../../../../_runtime/metro/13983__.js";
import _modDef13984 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_medium.png.js";
import _modDef13985 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_silver_badge_large.png.js";
import _modDef13986 from "../../../../../../_runtime/metro/13986__.js";
import _modDef13987 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_medium.png.js";
import _modDef13988 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_gold_badge_large.png.js";
import _modDef13989 from "../../../../../../_runtime/metro/13989__.js";
import _modDef13990 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_medium.png.js";
import _modDef13991 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_platinum_badge_large.png.js";
import _modDef13992 from "../../../../../../_runtime/metro/13992__.js";
import _modDef13993 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_medium.png.js";
import _modDef13994 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_diamond_badge_large.png.js";
import _modDef13995 from "../../../../../../_runtime/metro/13995__.js";
import _modDef13996 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_medium.png.js";
import _modDef13997 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_emerald_badge_large.png.js";
import _modDef13998 from "../../../../../../_runtime/metro/13998__.js";
import _modDef13999 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_medium.png.js";
import _modDef14000 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_ruby_badge_large.png.js";
import _modDef14001 from "../../../../../../_runtime/metro/14001__.js";
import _modDef14002 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_medium.png.js";
import _modDef14003 from "../../../../../../discord_assets/assets/premium/tiered_tenure_badging/mobile_opal_badge_large.png.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef13980, medium: _modDef13981, large: _modDef13982 };
const obj2 = { small: _modDef13980, medium: _modDef13981, large: _modDef13982 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef13983, medium: _modDef13984, large: _modDef13985 };
const obj3 = { small: _modDef13983, medium: _modDef13984, large: _modDef13985 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef13986, medium: _modDef13987, large: _modDef13988 };
const obj4 = { small: _modDef13986, medium: _modDef13987, large: _modDef13988 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef13989, medium: _modDef13990, large: _modDef13991 };
const obj5 = { small: _modDef13989, medium: _modDef13990, large: _modDef13991 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef13992, medium: _modDef13993, large: _modDef13994 };
const obj6 = { small: _modDef13992, medium: _modDef13993, large: _modDef13994 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef13995, medium: _modDef13996, large: _modDef13997 };
const obj7 = { small: _modDef13995, medium: _modDef13996, large: _modDef13997 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef13998, medium: _modDef13999, large: _modDef14000 };
const obj8 = { small: _modDef13998, medium: _modDef13999, large: _modDef14000 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14001, medium: _modDef14002, large: _modDef14003 };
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
