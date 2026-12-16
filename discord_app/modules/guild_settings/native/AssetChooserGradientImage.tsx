// === Module 20730: AssetChooserGradientImage ===

// Module 20730 (AssetChooserGradientImage)
import FastImageDefault from "FastImage" /* 6027 */;
import assetHelpers from "assetHelpers" /* 7027 */;
import _modDef20731 from "module_20731" /* 20731 */;
import _modDef20732 from "module_20732" /* 20732 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef20731 }, 3: null };
const obj2 = { uri: _modDef20731 };
obj[2] = { uri: _modDef20731 };
const obj3 = { uri: _modDef20731 };
obj[3] = { uri: _modDef20732 };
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