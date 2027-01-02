// === Module 10354: PremiumFeaturesLogo ===

// Module 10354 (PremiumFeaturesLogo)
import PremiumUtils from "PremiumUtils" /* 2183 */;
import _modDef6213 from "module_6213" /* 6213 */;
import _modDef10355 from "module_10355" /* 10355 */;
import noop from "module_19" /* 19 */;

require = fn;
const PremiumTypes = fn(1394).PremiumTypes;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesLogo.tsx");

export default function PremiumFeaturesLogo(premiumType) {
  premiumType = premiumType.premiumType;
  if (premiumType === PremiumTypes.TIER_0) {
    let tmp3 = _modDef10355;
    let tmp = importDefault;
  } else {
    tmp = importDefault;
    tmp3 = _modDef6213;
  }
  const obj = { accessible: true, accessibilityLabel: null, accessibilityRole: "header", style: null, resizeMode: "contain", source: null };
  const tmpResult = tmp(6122);
  obj.accessibilityLabel = PremiumUtils.getPremiumTypeDisplayName(premiumType);
  obj.style = premiumType.style;
  obj.source = tmp3;
  return <tmpResult accessible accessibilityLabel={null} accessibilityRole="header" style={null} resizeMode="contain" source={null} />;
};