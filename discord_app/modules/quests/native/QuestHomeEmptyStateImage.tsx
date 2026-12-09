// === Module 17062: QuestHomeEmptyStateImage ===

// Module 17062 (QuestHomeEmptyStateImage)
import FastImageDefault from "FastImage" /* 5921 */;
import assetHelpers from "assetHelpers" /* 6917 */;
import _modDef17063 from "module_17063" /* 17063 */;
import _modDef17064 from "module_17064" /* 17064 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef17063 }, 3: null };
const obj2 = { uri: _modDef17063 };
obj[2] = { uri: _modDef17063 };
const obj3 = { uri: _modDef17063 };
obj[3] = { uri: _modDef17064 };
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