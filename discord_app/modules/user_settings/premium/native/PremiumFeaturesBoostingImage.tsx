// === Module 14146: PremiumFeaturesBoostingImage ===

// Module 14146 (PremiumFeaturesBoostingImage)
import FastImageDefault from "FastImage" /* 5958 */;
import assetHelpers from "assetHelpers" /* 6957 */;
import _modDef14147 from "module_14147" /* 14147 */;
import _modDef14148 from "module_14148" /* 14148 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14147 }, 3: null };
const obj2 = { uri: _modDef14147 };
obj[2] = { uri: _modDef14147 };
const obj3 = { uri: _modDef14147 };
obj[3] = { uri: _modDef14148 };
let closure_5 = { width: 324, height: 187 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesBoostingImage.tsx");

export function PremiumFeaturesBoostingImage(arg0) {
  ({ resizeMode, style } = arg0);
  obj = { fadeDuration: 0, source: null, style: null, resizeMode: null };
  obj.source = assetHelpers.getAssetSource(obj);
  items = [closure_5, style];
  obj.style = items;
  obj.resizeMode = resizeMode;
  return <tmp fadeDuration={0} source={null} style={null} resizeMode={null} />;
}