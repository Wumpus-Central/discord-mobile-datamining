// === Module 12192: ChatGDMUpsellImage ===

// Module 12192 (ChatGDMUpsellImage)
import FastImageDefault from "FastImage" /* 5958 */;
import assetHelpers from "assetHelpers" /* 6957 */;
import _modDef12193 from "module_12193" /* 12193 */;
import _modDef12194 from "module_12194" /* 12194 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef12193 }, 3: null };
const obj2 = { uri: _modDef12193 };
obj[2] = { uri: _modDef12193 };
const obj3 = { uri: _modDef12193 };
obj[3] = { uri: _modDef12194 };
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