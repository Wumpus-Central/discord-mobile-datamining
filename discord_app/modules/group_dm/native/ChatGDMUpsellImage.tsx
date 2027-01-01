// === Module 12879: ChatGDMUpsellImage ===

// Module 12879 (ChatGDMUpsellImage)
import FastImageDefault from "FastImage" /* 6122 */;
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef12880 from "module_12880" /* 12880 */;
import _modDef12881 from "module_12881" /* 12881 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef12880 }, 3: null };
const obj2 = { uri: _modDef12880 };
obj[2] = { uri: _modDef12880 };
const obj3 = { uri: _modDef12880 };
obj[3] = { uri: _modDef12881 };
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