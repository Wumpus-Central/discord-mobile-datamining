// === Module 10233: PremiumFeaturesLogo ===

// Module 10233 (PremiumFeaturesLogo)
import PremiumUtils from "PremiumUtils" /* 2182 */;
import _modDef6114 from "module_6114" /* 6114 */;
import _modDef10234 from "module_10234" /* 10234 */;
import noop from "module_19" /* 19 */;

require = fn;
const PremiumTypes = fn(1393).PremiumTypes;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesLogo.tsx");

export default function PremiumFeaturesLogo(premiumType) {
  premiumType = premiumType.premiumType;
  if (premiumType === PremiumTypes.TIER_0) {
    let tmp3 = _modDef10234;
    let tmp = importDefault;
  } else {
    tmp = importDefault;
    tmp3 = _modDef6114;
  }
  const obj = { accessible: true, accessibilityLabel: null, accessibilityRole: "header", style: null, resizeMode: "contain", source: null };
  const tmpResult = tmp(6023);
  obj.accessibilityLabel = PremiumUtils.getPremiumTypeDisplayName(premiumType);
  obj.style = premiumType.style;
  obj.source = tmp3;
  return <tmpResult accessible accessibilityLabel={null} accessibilityRole="header" style={null} resizeMode="contain" source={null} />;
};