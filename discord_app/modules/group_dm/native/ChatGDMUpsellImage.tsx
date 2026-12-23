// === Module 12654: ChatGDMUpsellImage ===

// Module 12654 (ChatGDMUpsellImage)
import FastImageDefault from "FastImage" /* 6121 */;
import assetHelpers from "assetHelpers" /* 7122 */;
import _modDef12655 from "module_12655" /* 12655 */;
import _modDef12656 from "module_12656" /* 12656 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef12655 }, 3: null };
const obj2 = { uri: _modDef12655 };
obj[2] = { uri: _modDef12655 };
const obj3 = { uri: _modDef12655 };
obj[3] = { uri: _modDef12656 };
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