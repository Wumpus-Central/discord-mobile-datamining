// === Module 17159: QuestHomeEmptyStateImage ===

// Module 17159 (QuestHomeEmptyStateImage)
import FastImageDefault from "FastImage" /* 5958 */;
import assetHelpers from "assetHelpers" /* 6957 */;
import _modDef17160 from "module_17160" /* 17160 */;
import _modDef17161 from "module_17161" /* 17161 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef17160 }, 3: null };
const obj2 = { uri: _modDef17160 };
obj[2] = { uri: _modDef17160 };
const obj3 = { uri: _modDef17160 };
obj[3] = { uri: _modDef17161 };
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