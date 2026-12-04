// === Module 11983: ChatGDMUpsellImage ===

// Module 11983 (ChatGDMUpsellImage)
import FastImageDefault from "FastImage" /* 5930 */;
import assetHelpers from "assetHelpers" /* 6924 */;
import _modDef11984 from "module_11984" /* 11984 */;
import _modDef11985 from "module_11985" /* 11985 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef11984 }, 3: null };
const obj2 = { uri: _modDef11984 };
obj[2] = { uri: _modDef11984 };
const obj3 = { uri: _modDef11984 };
obj[3] = { uri: _modDef11985 };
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