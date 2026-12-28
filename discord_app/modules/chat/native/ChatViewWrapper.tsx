// === Module 12138: ChatViewWrapper ===

// Module 12138 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 12140 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 12162 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12139 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;