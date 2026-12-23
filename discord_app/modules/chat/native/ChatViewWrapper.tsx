// === Module 12132: ChatViewWrapper ===

// Module 12132 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 12134 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 12154 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12133 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;