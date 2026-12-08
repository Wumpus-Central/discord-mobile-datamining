// === Module 11613: ChatViewWrapper ===

// Module 11613 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11615 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11631 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11614 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;