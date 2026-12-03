// === Module 13694: useMobileTenureBadgeImages ===

// Module 13694 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1390 */;
import _modDef13695 from "module_13695" /* 13695 */;
import _modDef13696 from "module_13696" /* 13696 */;
import _modDef13697 from "module_13697" /* 13697 */;
import _modDef13698 from "module_13698" /* 13698 */;
import _modDef13699 from "module_13699" /* 13699 */;
import _modDef13700 from "module_13700" /* 13700 */;
import _modDef13701 from "module_13701" /* 13701 */;
import _modDef13702 from "module_13702" /* 13702 */;
import _modDef13703 from "module_13703" /* 13703 */;
import _modDef13704 from "module_13704" /* 13704 */;
import _modDef13705 from "module_13705" /* 13705 */;
import _modDef13706 from "module_13706" /* 13706 */;
import _modDef13707 from "module_13707" /* 13707 */;
import _modDef13708 from "module_13708" /* 13708 */;
import _modDef13709 from "module_13709" /* 13709 */;
import _modDef13710 from "module_13710" /* 13710 */;
import _modDef13711 from "module_13711" /* 13711 */;
import _modDef13712 from "module_13712" /* 13712 */;
import _modDef13713 from "module_13713" /* 13713 */;
import _modDef13714 from "module_13714" /* 13714 */;
import _modDef13715 from "module_13715" /* 13715 */;
import _modDef13716 from "module_13716" /* 13716 */;
import _modDef13717 from "module_13717" /* 13717 */;
import _modDef13718 from "module_13718" /* 13718 */;
import size from "module_2" /* 2 */;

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
const result = size.fileFinishedImporting("modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx");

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