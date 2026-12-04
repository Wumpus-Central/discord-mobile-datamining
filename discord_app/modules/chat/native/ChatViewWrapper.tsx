// === Module 11515: ChatViewWrapper ===

// Module 11515 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11517 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11533 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11516 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;