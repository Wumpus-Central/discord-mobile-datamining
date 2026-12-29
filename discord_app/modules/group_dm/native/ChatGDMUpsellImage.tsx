// === Module 12738: ChatGDMUpsellImage ===

// Module 12738 (ChatGDMUpsellImage)
import FastImageDefault from "FastImage" /* 6122 */;
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef12739 from "module_12739" /* 12739 */;
import _modDef12740 from "module_12740" /* 12740 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef12739 }, 3: null };
const obj2 = { uri: _modDef12739 };
obj[2] = { uri: _modDef12739 };
const obj3 = { uri: _modDef12739 };
obj[3] = { uri: _modDef12740 };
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