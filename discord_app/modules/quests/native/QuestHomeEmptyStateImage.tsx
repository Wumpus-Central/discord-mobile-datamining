// === Module 16812: QuestHomeEmptyStateImage ===

// Module 16812 (QuestHomeEmptyStateImage)
import FastImageDefault from "FastImage" /* 5866 */;
import assetHelpers from "assetHelpers" /* 6859 */;
import _modDef16813 from "module_16813" /* 16813 */;
import _modDef16814 from "module_16814" /* 16814 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef16813 }, 3: null };
const obj2 = { uri: _modDef16813 };
obj[2] = { uri: _modDef16813 };
const obj3 = { uri: _modDef16813 };
obj[3] = { uri: _modDef16814 };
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