// === Module 17257: QuestHomeEmptyStateImage ===

// Module 17257 (QuestHomeEmptyStateImage)
import FastImageDefault from "FastImage" /* 6027 */;
import assetHelpers from "assetHelpers" /* 7027 */;
import _modDef17258 from "module_17258" /* 17258 */;
import _modDef17259 from "module_17259" /* 17259 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef17258 }, 3: null };
const obj2 = { uri: _modDef17258 };
obj[2] = { uri: _modDef17258 };
const obj3 = { uri: _modDef17258 };
obj[3] = { uri: _modDef17259 };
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