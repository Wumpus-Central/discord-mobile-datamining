// === Module 11810: ChatViewWrapper ===

// Module 11810 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11812 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11827 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11811 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;