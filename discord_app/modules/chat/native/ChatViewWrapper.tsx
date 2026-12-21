// === Module 12016: ChatViewWrapper ===

// Module 12016 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 12018 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 12038 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12017 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;