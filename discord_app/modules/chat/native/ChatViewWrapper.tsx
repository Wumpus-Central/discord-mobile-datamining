// === Module 11514: ChatViewWrapper ===

// Module 11514 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11516 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11532 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11515 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;