// === Module 20492: AssetChooserGradientImage ===

// Module 20492 (AssetChooserGradientImage)
import FastImageDefault from "FastImage" /* 5866 */;
import assetHelpers from "assetHelpers" /* 6859 */;
import _modDef20493 from "module_20493" /* 20493 */;
import _modDef20494 from "module_20494" /* 20494 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef20493 }, 3: null };
const obj2 = { uri: _modDef20493 };
obj[2] = { uri: _modDef20493 };
const obj3 = { uri: _modDef20493 };
obj[3] = { uri: _modDef20494 };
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