// === Module 12336: ChatGDMUpsellImage ===

// Module 12336 (ChatGDMUpsellImage)
import FastImageDefault from "FastImage" /* 6042 */;
import assetHelpers from "assetHelpers" /* 7042 */;
import _modDef12337 from "module_12337" /* 12337 */;
import _modDef12338 from "module_12338" /* 12338 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef12337 }, 3: null };
const obj2 = { uri: _modDef12337 };
obj[2] = { uri: _modDef12337 };
const obj3 = { uri: _modDef12337 };
obj[3] = { uri: _modDef12338 };
let closure_5 = { width: 275, height: 150 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/group_dm/native/ChatGDMUpsellImage.tsx");

export function ChatGDMUpsellImage(arg0) {
  ({ resizeMode, style } = arg0);
  obj = { fadeDuration: 0, source: null, style: null, resizeMode: null };
  obj.source = assetHelpers.getAssetSource(obj);
  items = [closure_5, style];
  obj.style = items;
  obj.resizeMode = resizeMode;
  return <tmp fadeDuration={0} source={null} style={null} resizeMode={null} />;
}