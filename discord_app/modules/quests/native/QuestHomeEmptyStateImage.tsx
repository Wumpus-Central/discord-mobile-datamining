// === Module 17720: QuestHomeEmptyStateImage ===

// Module 17720 (QuestHomeEmptyStateImage)
import FastImageDefault from "FastImage" /* 6122 */;
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef17721 from "module_17721" /* 17721 */;
import _modDef17722 from "module_17722" /* 17722 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef17721 }, 3: null };
const obj2 = { uri: _modDef17721 };
obj[2] = { uri: _modDef17721 };
const obj3 = { uri: _modDef17721 };
obj[3] = { uri: _modDef17722 };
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