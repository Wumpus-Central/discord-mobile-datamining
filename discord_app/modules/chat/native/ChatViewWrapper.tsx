// === Module 11780: ChatViewWrapper ===

// Module 11780 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11782 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11802 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11781 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;