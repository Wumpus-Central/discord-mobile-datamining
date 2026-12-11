// === Module 20536: AssetChooserGradientImage ===

// Module 20536 (AssetChooserGradientImage)
import FastImageDefault from "FastImage" /* 5958 */;
import assetHelpers from "assetHelpers" /* 6956 */;
import _modDef20537 from "module_20537" /* 20537 */;
import _modDef20538 from "module_20538" /* 20538 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef20537 }, 3: null };
const obj2 = { uri: _modDef20537 };
obj[2] = { uri: _modDef20537 };
const obj3 = { uri: _modDef20537 };
obj[3] = { uri: _modDef20538 };
let closure_5 = { width: 343, height: 193 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_settings/native/AssetChooserGradientImage.tsx");

export function AssetChooserGradientImage(arg0) {
  ({ resizeMode, style } = arg0);
  obj = { fadeDuration: 0, source: null, style: null, resizeMode: null };
  obj.source = assetHelpers.getAssetSource(obj);
  items = [closure_5, style];
  obj.style = items;
  obj.resizeMode = resizeMode;
  return <tmp fadeDuration={0} source={null} style={null} resizeMode={null} />;
}