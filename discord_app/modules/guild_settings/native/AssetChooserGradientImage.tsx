// === Module 20122: AssetChooserGradientImage ===

// Module 20122 (AssetChooserGradientImage)
import FastImageDefault from "FastImage" /* 5864 */;
import assetHelpers from "assetHelpers" /* 6856 */;
import _modDef20123 from "module_20123" /* 20123 */;
import _modDef20124 from "module_20124" /* 20124 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef20123 }, 3: null };
const obj2 = { uri: _modDef20123 };
obj[2] = { uri: _modDef20123 };
const obj3 = { uri: _modDef20123 };
obj[3] = { uri: _modDef20124 };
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