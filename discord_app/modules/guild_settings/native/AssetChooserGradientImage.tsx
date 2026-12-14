// === Module 20604: AssetChooserGradientImage ===

// Module 20604 (AssetChooserGradientImage)
import FastImageDefault from "FastImage" /* 5958 */;
import assetHelpers from "assetHelpers" /* 6957 */;
import _modDef20605 from "module_20605" /* 20605 */;
import _modDef20606 from "module_20606" /* 20606 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef20605 }, 3: null };
const obj2 = { uri: _modDef20605 };
obj[2] = { uri: _modDef20605 };
const obj3 = { uri: _modDef20605 };
obj[3] = { uri: _modDef20606 };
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