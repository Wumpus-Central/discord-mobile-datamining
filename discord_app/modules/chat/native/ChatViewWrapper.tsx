// === Module 11690: ChatViewWrapper ===

// Module 11690 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11692 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11712 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11691 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;