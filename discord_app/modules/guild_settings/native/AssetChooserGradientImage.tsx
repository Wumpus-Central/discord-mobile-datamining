// === Module 20894: AssetChooserGradientImage ===

// Module 20894 (AssetChooserGradientImage)
import FastImageDefault from "FastImage" /* 6119 */;
import assetHelpers from "assetHelpers" /* 7120 */;
import _modDef20895 from "module_20895" /* 20895 */;
import _modDef20896 from "module_20896" /* 20896 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef20895 }, 3: null };
const obj2 = { uri: _modDef20895 };
obj[2] = { uri: _modDef20895 };
const obj3 = { uri: _modDef20895 };
obj[3] = { uri: _modDef20896 };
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