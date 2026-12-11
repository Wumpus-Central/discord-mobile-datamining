// === Module 12176: ChatGDMUpsellImage ===

// Module 12176 (ChatGDMUpsellImage)
import FastImageDefault from "FastImage" /* 5958 */;
import assetHelpers from "assetHelpers" /* 6956 */;
import _modDef12177 from "module_12177" /* 12177 */;
import _modDef12178 from "module_12178" /* 12178 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef12177 }, 3: null };
const obj2 = { uri: _modDef12177 };
obj[2] = { uri: _modDef12177 };
const obj3 = { uri: _modDef12177 };
obj[3] = { uri: _modDef12178 };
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