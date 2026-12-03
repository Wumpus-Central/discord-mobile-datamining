// === Module 10020: PremiumFeaturesLogo ===

// Module 10020 (PremiumFeaturesLogo)
import PremiumUtils from "PremiumUtils" /* 2176 */;
import _modDef5954 from "module_5954" /* 5954 */;
import _modDef10021 from "module_10021" /* 10021 */;
import noop from "module_19" /* 19 */;

require = fn;
const PremiumTypes = fn(1390).PremiumTypes;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesLogo.tsx");

export default function PremiumFeaturesLogo(premiumType) {
  premiumType = premiumType.premiumType;
  if (premiumType === PremiumTypes.TIER_0) {
    let tmp3 = _modDef10021;
    let tmp = importDefault;
  } else {
    tmp = importDefault;
    tmp3 = _modDef5954;
  }
  const obj = { accessible: true, accessibilityLabel: null, accessibilityRole: "header", style: null, resizeMode: "contain", source: null };
  const tmpResult = tmp(5864);
  obj.accessibilityLabel = PremiumUtils.getPremiumTypeDisplayName(premiumType);
  obj.style = premiumType.style;
  obj.source = tmp3;
  return <tmpResult accessible accessibilityLabel={null} accessibilityRole="header" style={null} resizeMode="contain" source={null} />;
};