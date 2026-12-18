// === Module 10260: PremiumFeaturesLogo ===

// Module 10260 (PremiumFeaturesLogo)
import PremiumUtils from "PremiumUtils" /* 2182 */;
import _modDef6142 from "module_6142" /* 6142 */;
import _modDef10261 from "module_10261" /* 10261 */;
import noop from "module_19" /* 19 */;

require = fn;
const PremiumTypes = fn(1393).PremiumTypes;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesLogo.tsx");

export default function PremiumFeaturesLogo(premiumType) {
  premiumType = premiumType.premiumType;
  if (premiumType === PremiumTypes.TIER_0) {
    let tmp3 = _modDef10261;
    let tmp = importDefault;
  } else {
    tmp = importDefault;
    tmp3 = _modDef6142;
  }
  const obj = { accessible: true, accessibilityLabel: null, accessibilityRole: "header", style: null, resizeMode: "contain", source: null };
  const tmpResult = tmp(6051);
  obj.accessibilityLabel = PremiumUtils.getPremiumTypeDisplayName(premiumType);
  obj.style = premiumType.style;
  obj.source = tmp3;
  return <tmpResult accessible accessibilityLabel={null} accessibilityRole="header" style={null} resizeMode="contain" source={null} />;
};