// === Module 12323: ChatGDMUpsellImage ===

// Module 12323 (ChatGDMUpsellImage)
import FastImageDefault from "FastImage" /* 6027 */;
import assetHelpers from "assetHelpers" /* 7027 */;
import _modDef12324 from "module_12324" /* 12324 */;
import _modDef12325 from "module_12325" /* 12325 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef12324 }, 3: null };
const obj2 = { uri: _modDef12324 };
obj[2] = { uri: _modDef12324 };
const obj3 = { uri: _modDef12324 };
obj[3] = { uri: _modDef12325 };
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