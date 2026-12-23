// === Module 10347: PremiumFeaturesLogo ===

// Module 10347 (PremiumFeaturesLogo)
import PremiumUtils from "PremiumUtils" /* 2183 */;
import _modDef6210 from "module_6210" /* 6210 */;
import _modDef10348 from "module_10348" /* 10348 */;
import noop from "module_19" /* 19 */;

require = fn;
const PremiumTypes = fn(1394).PremiumTypes;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesLogo.tsx");

export default function PremiumFeaturesLogo(premiumType) {
  premiumType = premiumType.premiumType;
  if (premiumType === PremiumTypes.TIER_0) {
    let tmp3 = _modDef10348;
    let tmp = importDefault;
  } else {
    tmp = importDefault;
    tmp3 = _modDef6210;
  }
  const obj = { accessible: true, accessibilityLabel: null, accessibilityRole: "header", style: null, resizeMode: "contain", source: null };
  const tmpResult = tmp(6119);
  obj.accessibilityLabel = PremiumUtils.getPremiumTypeDisplayName(premiumType);
  obj.style = premiumType.style;
  obj.source = tmp3;
  return <tmpResult accessible accessibilityLabel={null} accessibilityRole="header" style={null} resizeMode="contain" source={null} />;
};