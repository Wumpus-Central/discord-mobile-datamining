// === Module 17741: QuestHomeEmptyStateImage ===

// Module 17741 (QuestHomeEmptyStateImage)
import FastImageDefault from "FastImage" /* 6122 */;
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef17742 from "module_17742" /* 17742 */;
import _modDef17743 from "module_17743" /* 17743 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef17742 }, 3: null };
const obj2 = { uri: _modDef17742 };
obj[2] = { uri: _modDef17742 };
const obj3 = { uri: _modDef17742 };
obj[3] = { uri: _modDef17743 };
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