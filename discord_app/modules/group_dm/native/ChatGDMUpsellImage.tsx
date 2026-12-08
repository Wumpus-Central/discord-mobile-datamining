// === Module 12083: ChatGDMUpsellImage ===

// Module 12083 (ChatGDMUpsellImage)
import FastImageDefault from "FastImage" /* 5907 */;
import assetHelpers from "assetHelpers" /* 6903 */;
import _modDef12084 from "module_12084" /* 12084 */;
import _modDef12085 from "module_12085" /* 12085 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef12084 }, 3: null };
const obj2 = { uri: _modDef12084 };
obj[2] = { uri: _modDef12084 };
const obj3 = { uri: _modDef12084 };
obj[3] = { uri: _modDef12085 };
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