// === Module 12366: ChatGDMUpsellImage ===

// Module 12366 (ChatGDMUpsellImage)
import FastImageDefault from "FastImage" /* 6051 */;
import assetHelpers from "assetHelpers" /* 7052 */;
import _modDef12367 from "module_12367" /* 12367 */;
import _modDef12368 from "module_12368" /* 12368 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef12367 }, 3: null };
const obj2 = { uri: _modDef12367 };
obj[2] = { uri: _modDef12367 };
const obj3 = { uri: _modDef12367 };
obj[3] = { uri: _modDef12368 };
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