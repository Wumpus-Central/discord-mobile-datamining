// === Module 12118: ChatGDMUpsellImage ===

// Module 12118 (ChatGDMUpsellImage)
import FastImageDefault from "FastImage" /* 5921 */;
import assetHelpers from "assetHelpers" /* 6917 */;
import _modDef12119 from "module_12119" /* 12119 */;
import _modDef12120 from "module_12120" /* 12120 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef12119 }, 3: null };
const obj2 = { uri: _modDef12119 };
obj[2] = { uri: _modDef12119 };
const obj3 = { uri: _modDef12119 };
obj[3] = { uri: _modDef12120 };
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