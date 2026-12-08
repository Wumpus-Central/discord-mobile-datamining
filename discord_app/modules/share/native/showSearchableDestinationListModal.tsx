// === Module 8957: showSearchableDestinationListModal ===

// Module 8957 (showSearchableDestinationListModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5758 */;
import ChatInputUtils from "ChatInputUtils" /* 5776 */;
import useIsWindowLarge from "useIsWindowLarge" /* 7272 */;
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