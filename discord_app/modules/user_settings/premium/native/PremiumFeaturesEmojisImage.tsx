// === Module 13982: PremiumFeaturesEmojisImage ===

// Module 13982 (PremiumFeaturesEmojisImage)
import FastImageDefault from "FastImage" /* 5903 */;
import assetHelpers from "assetHelpers" /* 6899 */;
import _modDef13983 from "module_13983" /* 13983 */;
import _modDef13984 from "module_13984" /* 13984 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef13983 }, 3: null };
const obj2 = { uri: _modDef13983 };
obj[2] = { uri: _modDef13983 };
const obj3 = { uri: _modDef13983 };
obj[3] = { uri: _modDef13984 };
let closure_5 = { width: 314, height: 195 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesEmojisImage.tsx");

export function PremiumFeaturesEmojisImage(arg0) {
  ({ resizeMode, style } = arg0);
  obj = { fadeDuration: 0, source: null, style: null, resizeMode: null };
  obj.source = assetHelpers.getAssetSource(obj);
  items = [closure_5, style];
  obj.style = items;
  obj.resizeMode = resizeMode;
  return <tmp fadeDuration={0} source={null} style={null} resizeMode={null} />;
}