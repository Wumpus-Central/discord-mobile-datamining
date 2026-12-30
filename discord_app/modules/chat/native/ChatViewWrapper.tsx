// === Module 12155: ChatViewWrapper ===

// Module 12155 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 12157 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 12258 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12156 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;