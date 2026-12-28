// === Module 17613: QuestHomeEmptyStateImage ===

// Module 17613 (QuestHomeEmptyStateImage)
import FastImageDefault from "FastImage" /* 6121 */;
import assetHelpers from "assetHelpers" /* 7122 */;
import _modDef17614 from "module_17614" /* 17614 */;
import _modDef17615 from "module_17615" /* 17615 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef17614 }, 3: null };
const obj2 = { uri: _modDef17614 };
obj[2] = { uri: _modDef17614 };
const obj3 = { uri: _modDef17614 };
obj[3] = { uri: _modDef17615 };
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