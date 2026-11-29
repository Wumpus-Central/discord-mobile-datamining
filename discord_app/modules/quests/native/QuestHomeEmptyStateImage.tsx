// === Module 16589: QuestHomeEmptyStateImage ===

// Module 16589 (QuestHomeEmptyStateImage)
import FastImageDefault from "FastImage" /* 5730 */;
import assetHelpers from "assetHelpers" /* 7261 */;
import _modDef16590 from "module_16590" /* 16590 */;
import _modDef16591 from "module_16591" /* 16591 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef16590 }, 3: null };
const obj2 = { uri: _modDef16590 };
obj[2] = { uri: _modDef16590 };
const obj3 = { uri: _modDef16590 };
obj[3] = { uri: _modDef16591 };
let closure_5 = { width: 375, height: 229 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestHomeEmptyStateImage.tsx");

export function QuestHomeEmptyStateImage(arg0) {
  ({ resizeMode, style } = arg0);
  obj = { fadeDuration: 0, source: null, style: null, resizeMode: null };
  obj.source = assetHelpers.getAssetSource(obj);
  items = [closure_5, style];
  obj.style = items;
  obj.resizeMode = resizeMode;
  return <tmp fadeDuration={0} source={null} style={null} resizeMode={null} />;
}