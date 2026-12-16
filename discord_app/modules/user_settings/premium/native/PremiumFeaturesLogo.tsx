// === Module 10230: PremiumFeaturesLogo ===

// Module 10230 (PremiumFeaturesLogo)
import PremiumUtils from "PremiumUtils" /* 2181 */;
import _modDef6118 from "module_6118" /* 6118 */;
import _modDef10231 from "module_10231" /* 10231 */;
import noop from "module_19" /* 19 */;

require = fn;
const PremiumTypes = fn(1392).PremiumTypes;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesLogo.tsx");

export default function PremiumFeaturesLogo(premiumType) {
  premiumType = premiumType.premiumType;
  if (premiumType === PremiumTypes.TIER_0) {
    let tmp3 = _modDef10231;
    let tmp = importDefault;
  } else {
    tmp = importDefault;
    tmp3 = _modDef6118;
  }
  const obj = { accessible: true, accessibilityLabel: null, accessibilityRole: "header", style: null, resizeMode: "contain", source: null };
  const tmpResult = tmp(6027);
  obj.accessibilityLabel = PremiumUtils.getPremiumTypeDisplayName(premiumType);
  obj.style = premiumType.style;
  obj.source = tmp3;
  return <tmpResult accessible accessibilityLabel={null} accessibilityRole="header" style={null} resizeMode="contain" source={null} />;
};