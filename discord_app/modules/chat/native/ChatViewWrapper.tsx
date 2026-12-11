// === Module 11678: ChatViewWrapper ===

// Module 11678 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11680 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11700 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11679 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;