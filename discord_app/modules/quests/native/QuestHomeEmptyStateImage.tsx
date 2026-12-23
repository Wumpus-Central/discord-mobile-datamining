// === Module 17592: QuestHomeEmptyStateImage ===

// Module 17592 (QuestHomeEmptyStateImage)
import FastImageDefault from "FastImage" /* 6121 */;
import assetHelpers from "assetHelpers" /* 7122 */;
import _modDef17593 from "module_17593" /* 17593 */;
import _modDef17594 from "module_17594" /* 17594 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef17593 }, 3: null };
const obj2 = { uri: _modDef17593 };
obj[2] = { uri: _modDef17593 };
const obj3 = { uri: _modDef17593 };
obj[3] = { uri: _modDef17594 };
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