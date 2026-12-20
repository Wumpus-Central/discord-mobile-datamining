// === Module 12495: ChatGDMUpsellImage ===

// Module 12495 (ChatGDMUpsellImage)
import FastImageDefault from "FastImage" /* 6023 */;
import assetHelpers from "assetHelpers" /* 7024 */;
import _modDef12496 from "module_12496" /* 12496 */;
import _modDef12497 from "module_12497" /* 12497 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef12496 }, 3: null };
const obj2 = { uri: _modDef12496 };
obj[2] = { uri: _modDef12496 };
const obj3 = { uri: _modDef12496 };
obj[3] = { uri: _modDef12497 };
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