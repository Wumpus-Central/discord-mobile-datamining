// === Module 12291: ChatViewWrapper ===

// Module 12291 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 12293 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 12399 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12292 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;