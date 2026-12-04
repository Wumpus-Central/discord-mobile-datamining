// === Module 20571: AssetChooserGradientImage ===

// Module 20571 (AssetChooserGradientImage)
import FastImageDefault from "FastImage" /* 5930 */;
import assetHelpers from "assetHelpers" /* 6926 */;
import _modDef20572 from "module_20572" /* 20572 */;
import _modDef20573 from "module_20573" /* 20573 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef20572 }, 3: null };
const obj2 = { uri: _modDef20572 };
obj[2] = { uri: _modDef20572 };
const obj3 = { uri: _modDef20572 };
obj[3] = { uri: _modDef20573 };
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