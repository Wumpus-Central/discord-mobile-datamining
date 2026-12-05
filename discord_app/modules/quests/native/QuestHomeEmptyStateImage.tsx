// === Module 16961: QuestHomeEmptyStateImage ===

// Module 16961 (QuestHomeEmptyStateImage)
import FastImageDefault from "FastImage" /* 5903 */;
import assetHelpers from "assetHelpers" /* 6899 */;
import _modDef16962 from "module_16962" /* 16962 */;
import _modDef16963 from "module_16963" /* 16963 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef16962 }, 3: null };
const obj2 = { uri: _modDef16962 };
obj[2] = { uri: _modDef16962 };
const obj3 = { uri: _modDef16962 };
obj[3] = { uri: _modDef16963 };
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