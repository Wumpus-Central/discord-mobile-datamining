// === Module 11973: ChatViewWrapper ===

// Module 11973 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11975 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11995 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11974 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;