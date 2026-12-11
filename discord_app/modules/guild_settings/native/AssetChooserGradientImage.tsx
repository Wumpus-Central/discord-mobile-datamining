// === Module 20505: AssetChooserGradientImage ===

// Module 20505 (AssetChooserGradientImage)
import FastImageDefault from "FastImage" /* 5955 */;
import assetHelpers from "assetHelpers" /* 6951 */;
import _modDef20506 from "module_20506" /* 20506 */;
import _modDef20507 from "module_20507" /* 20507 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef20506 }, 3: null };
const obj2 = { uri: _modDef20506 };
obj[2] = { uri: _modDef20506 };
const obj3 = { uri: _modDef20506 };
obj[3] = { uri: _modDef20507 };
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