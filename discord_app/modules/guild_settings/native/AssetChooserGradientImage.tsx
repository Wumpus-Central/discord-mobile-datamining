// === Module 20768: AssetChooserGradientImage ===

// Module 20768 (AssetChooserGradientImage)
import FastImageDefault from "FastImage" /* 6023 */;
import assetHelpers from "assetHelpers" /* 7024 */;
import _modDef20769 from "module_20769" /* 20769 */;
import _modDef20770 from "module_20770" /* 20770 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef20769 }, 3: null };
const obj2 = { uri: _modDef20769 };
obj[2] = { uri: _modDef20769 };
const obj3 = { uri: _modDef20769 };
obj[3] = { uri: _modDef20770 };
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