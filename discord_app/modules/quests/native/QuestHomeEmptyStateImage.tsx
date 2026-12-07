// === Module 17010: QuestHomeEmptyStateImage ===

// Module 17010 (QuestHomeEmptyStateImage)
import FastImageDefault from "FastImage" /* 5904 */;
import assetHelpers from "assetHelpers" /* 6900 */;
import _modDef17011 from "module_17011" /* 17011 */;
import _modDef17012 from "module_17012" /* 17012 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef17011 }, 3: null };
const obj2 = { uri: _modDef17011 };
obj[2] = { uri: _modDef17011 };
const obj3 = { uri: _modDef17011 };
obj[3] = { uri: _modDef17012 };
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