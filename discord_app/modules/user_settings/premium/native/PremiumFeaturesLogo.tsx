// === Module 10242: PremiumFeaturesLogo ===

// Module 10242 (PremiumFeaturesLogo)
import PremiumUtils from "PremiumUtils" /* 2182 */;
import _modDef6133 from "module_6133" /* 6133 */;
import _modDef10243 from "module_10243" /* 10243 */;
import noop from "module_19" /* 19 */;

require = fn;
const PremiumTypes = fn(1393).PremiumTypes;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesLogo.tsx");

export default function PremiumFeaturesLogo(premiumType) {
  premiumType = premiumType.premiumType;
  if (premiumType === PremiumTypes.TIER_0) {
    let tmp3 = _modDef10243;
    let tmp = importDefault;
  } else {
    tmp = importDefault;
    tmp3 = _modDef6133;
  }
  const obj = { accessible: true, accessibilityLabel: null, accessibilityRole: "header", style: null, resizeMode: "contain", source: null };
  const tmpResult = tmp(6042);
  obj.accessibilityLabel = PremiumUtils.getPremiumTypeDisplayName(premiumType);
  obj.style = premiumType.style;
  obj.source = tmp3;
  return <tmpResult accessible accessibilityLabel={null} accessibilityRole="header" style={null} resizeMode="contain" source={null} />;
};