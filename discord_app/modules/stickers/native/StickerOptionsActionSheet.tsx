// === Module 10992: StickerOptionsActionSheet ===

// Module 10992 (StickerOptionsActionSheet)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import ToastUtils from "ToastUtils" /* 5860 */;
import ClipboardUtils from "ClipboardUtils" /* 7602 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/stickers/native/StickerOptionsActionSheet.tsx");

export default function StickerOptionsActionSheet(stickerUrl) {
  stickerUrl = stickerUrl.stickerUrl;
  items = [stickerUrl];
  const callback = noop.useCallback(() => {
    ClipboardUtils.copy(stickerUrl);
    const result = ToastUtils.presentCopiedToClipboard();
    ActionSheetActionCreatorsDefault.hideActionSheet();
  }, items);
  let obj = { children: null };
  let obj2 = { hasIcons: true, children: null };
  const obj3 = { icon: jsx(stickerUrl(5875).LinkIcon, {}), label: null, onPress: null };
  const intl = stickerUrl(1112).intl;
  obj3.label = intl.string(stickerUrl(1112).t.B1ubHx);
  obj3.onPress = callback;
  obj2.children = jsx(stickerUrl(6759).TableRow, { icon: jsx(stickerUrl(5875).LinkIcon, {}), label: null, onPress: null });
  obj.children = jsx(stickerUrl(6850).TableRowGroup, { hasIcons: true, children: null });
  return jsx(stickerUrl(7610).ActionSheet, { children: null });
};