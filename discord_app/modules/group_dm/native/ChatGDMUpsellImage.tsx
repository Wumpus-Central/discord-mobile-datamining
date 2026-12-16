// === Module 12325: ChatGDMUpsellImage ===

// Module 12325 (ChatGDMUpsellImage)
import FastImageDefault from "FastImage" /* 6027 */;
import assetHelpers from "assetHelpers" /* 7027 */;
import _modDef12326 from "module_12326" /* 12326 */;
import _modDef12327 from "module_12327" /* 12327 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef12326 }, 3: null };
const obj2 = { uri: _modDef12326 };
obj[2] = { uri: _modDef12326 };
const obj3 = { uri: _modDef12326 };
obj[3] = { uri: _modDef12327 };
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