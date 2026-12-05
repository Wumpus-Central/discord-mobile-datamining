// === Module 10076: PremiumFeaturesLogo ===

// Module 10076 (PremiumFeaturesLogo)
import PremiumUtils from "PremiumUtils" /* 2179 */;
import _modDef5993 from "module_5993" /* 5993 */;
import _modDef10077 from "module_10077" /* 10077 */;
import noop from "module_19" /* 19 */;

require = fn;
const PremiumTypes = fn(1391).PremiumTypes;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesLogo.tsx");

export default function PremiumFeaturesLogo(premiumType) {
  premiumType = premiumType.premiumType;
  if (premiumType === PremiumTypes.TIER_0) {
    let tmp3 = _modDef10077;
    let tmp = importDefault;
  } else {
    tmp = importDefault;
    tmp3 = _modDef5993;
  }
  const obj = { accessible: true, accessibilityLabel: null, accessibilityRole: "header", style: null, resizeMode: "contain", source: null };
  const tmpResult = tmp(5903);
  obj.accessibilityLabel = PremiumUtils.getPremiumTypeDisplayName(premiumType);
  obj.style = premiumType.style;
  obj.source = tmp3;
  return <tmpResult accessible accessibilityLabel={null} accessibilityRole="header" style={null} resizeMode="contain" source={null} />;
};