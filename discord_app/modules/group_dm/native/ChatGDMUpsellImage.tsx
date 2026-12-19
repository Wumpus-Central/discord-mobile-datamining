// === Module 12493: ChatGDMUpsellImage ===

// Module 12493 (ChatGDMUpsellImage)
import FastImageDefault from "FastImage" /* 6023 */;
import assetHelpers from "assetHelpers" /* 7024 */;
import _modDef12494 from "module_12494" /* 12494 */;
import _modDef12495 from "module_12495" /* 12495 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef12494 }, 3: null };
const obj2 = { uri: _modDef12494 };
obj[2] = { uri: _modDef12494 };
const obj3 = { uri: _modDef12494 };
obj[3] = { uri: _modDef12495 };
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