// === Module 9101: showSearchableDestinationListModal ===

// Module 9101 (showSearchableDestinationListModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import ChatInputUtils from "ChatInputUtils" /* 5896 */;
import useIsWindowLarge from "useIsWindowLarge" /* 7396 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/share/native/showSearchableDestinationListModal.tsx");

export default function showSearchableDestinationListModal(promise, merged, c3) {
  ChatInputUtils.dismissKeyboard();
  const obj2 = ModalActionCreatorsDefault;
  if (!obj3.isIOS()) {
    const obj4 = { presentation: "modal" };
  } else {
    useIsWindowLarge;
  }
  return obj2.pushLazy(promise, merged, c3, obj4);
};