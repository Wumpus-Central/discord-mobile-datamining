// === Module 10086: PremiumFeaturesLogo ===

// Module 10086 (PremiumFeaturesLogo)
import PremiumUtils from "PremiumUtils" /* 2178 */;
import _modDef6020 from "module_6020" /* 6020 */;
import _modDef10087 from "module_10087" /* 10087 */;
import noop from "module_19" /* 19 */;

require = fn;
const PremiumTypes = fn(1391).PremiumTypes;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesLogo.tsx");

export default function PremiumFeaturesLogo(premiumType) {
  premiumType = premiumType.premiumType;
  if (premiumType === PremiumTypes.TIER_0) {
    let tmp3 = _modDef10087;
    let tmp = importDefault;
  } else {
    tmp = importDefault;
    tmp3 = _modDef6020;
  }
  const obj = { accessible: true, accessibilityLabel: null, accessibilityRole: "header", style: null, resizeMode: "contain", source: null };
  const tmpResult = tmp(5930);
  obj.accessibilityLabel = PremiumUtils.getPremiumTypeDisplayName(premiumType);
  obj.style = premiumType.style;
  obj.source = tmp3;
  return <tmpResult accessible accessibilityLabel={null} accessibilityRole="header" style={null} resizeMode="contain" source={null} />;
};