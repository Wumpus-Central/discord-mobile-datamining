// === Module 14612: useMobileTenureBadgeImages ===

// Module 14612 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import _modDef14613 from "module_14613" /* 14613 */;
import _modDef14614 from "module_14614" /* 14614 */;
import _modDef14615 from "module_14615" /* 14615 */;
import _modDef14616 from "module_14616" /* 14616 */;
import _modDef14617 from "module_14617" /* 14617 */;
import _modDef14618 from "module_14618" /* 14618 */;
import _modDef14619 from "module_14619" /* 14619 */;
import _modDef14620 from "module_14620" /* 14620 */;
import _modDef14621 from "module_14621" /* 14621 */;
import _modDef14622 from "module_14622" /* 14622 */;
import _modDef14623 from "module_14623" /* 14623 */;
import _modDef14624 from "module_14624" /* 14624 */;
import _modDef14625 from "module_14625" /* 14625 */;
import _modDef14626 from "module_14626" /* 14626 */;
import _modDef14627 from "module_14627" /* 14627 */;
import _modDef14628 from "module_14628" /* 14628 */;
import _modDef14629 from "module_14629" /* 14629 */;
import _modDef14630 from "module_14630" /* 14630 */;
import _modDef14631 from "module_14631" /* 14631 */;
import _modDef14632 from "module_14632" /* 14632 */;
import _modDef14633 from "module_14633" /* 14633 */;
import _modDef14634 from "module_14634" /* 14634 */;
import _modDef14635 from "module_14635" /* 14635 */;
import _modDef14636 from "module_14636" /* 14636 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: _modDef14613, medium: _modDef14614, large: _modDef14615 };
const obj2 = { small: _modDef14613, medium: _modDef14614, large: _modDef14615 };
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: _modDef14616, medium: _modDef14617, large: _modDef14618 };
const obj3 = { small: _modDef14616, medium: _modDef14617, large: _modDef14618 };
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: _modDef14619, medium: _modDef14620, large: _modDef14621 };
const obj4 = { small: _modDef14619, medium: _modDef14620, large: _modDef14621 };
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: _modDef14622, medium: _modDef14623, large: _modDef14624 };
const obj5 = { small: _modDef14622, medium: _modDef14623, large: _modDef14624 };
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: _modDef14625, medium: _modDef14626, large: _modDef14627 };
const obj6 = { small: _modDef14625, medium: _modDef14626, large: _modDef14627 };
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: _modDef14628, medium: _modDef14629, large: _modDef14630 };
const obj7 = { small: _modDef14628, medium: _modDef14629, large: _modDef14630 };
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: _modDef14631, medium: _modDef14632, large: _modDef14633 };
const obj8 = { small: _modDef14631, medium: _modDef14632, large: _modDef14633 };
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: _modDef14634, medium: _modDef14635, large: _modDef14636 };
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