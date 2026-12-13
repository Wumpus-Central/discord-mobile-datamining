// === Module 20591: AssetChooserGradientImage ===

// Module 20591 (AssetChooserGradientImage)
import FastImageDefault from "FastImage" /* 5958 */;
import assetHelpers from "assetHelpers" /* 6957 */;
import _modDef20592 from "module_20592" /* 20592 */;
import _modDef20593 from "module_20593" /* 20593 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef20592 }, 3: null };
const obj2 = { uri: _modDef20592 };
obj[2] = { uri: _modDef20592 };
const obj3 = { uri: _modDef20592 };
obj[3] = { uri: _modDef20593 };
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