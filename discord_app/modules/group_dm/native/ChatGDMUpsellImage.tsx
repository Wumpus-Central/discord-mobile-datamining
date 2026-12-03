// === Module 11914: ChatGDMUpsellImage ===

// Module 11914 (ChatGDMUpsellImage)
import FastImageDefault from "FastImage" /* 5864 */;
import assetHelpers from "assetHelpers" /* 6856 */;
import _modDef11915 from "module_11915" /* 11915 */;
import _modDef11916 from "module_11916" /* 11916 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef11915 }, 3: null };
const obj2 = { uri: _modDef11915 };
obj[2] = { uri: _modDef11915 };
const obj3 = { uri: _modDef11915 };
obj[3] = { uri: _modDef11916 };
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