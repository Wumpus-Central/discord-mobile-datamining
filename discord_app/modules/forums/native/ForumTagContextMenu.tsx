// === Module 11082: ForumTagContextMenu ===

// Module 11082 (ForumTagContextMenu)
import jsxProd from "jsxProd" /* 21 */;
import ToastUtils from "ToastUtils" /* 5725 */;
import ClipboardUtils from "ClipboardUtils" /* 7539 */;
import size from "module_2" /* 2 */;

const jsx = jsxProd.jsx;
const result = size.fileFinishedImporting("modules/forums/native/ForumTagContextMenu.tsx");

export default function ForumTagContextMenu(children) {
  const tagId = children.tagId;
  const DeveloperMode = tagId(4869).DeveloperMode;
  let obj = { label: null, IconComponent: null, action: null };
  const enabled = DeveloperMode.useSetting();
  const intl = tagId(1112).intl;
  obj.label = intl.string(tagId(1112).t["8VG6IY"]);
  obj.IconComponent = tagId(11083).IdIcon;
  obj.action = function action() {
    ClipboardUtils.copy(tagId);
    ToastUtils.presentIdCopied();
  };
  items = [obj];
  return jsx(tagId(9068).ContextMenu, { triggerOnLongPress: true, items, enabled, children: children.children });
};