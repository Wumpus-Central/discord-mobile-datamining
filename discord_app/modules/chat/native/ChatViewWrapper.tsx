// === Module 11703: ChatViewWrapper ===

// Module 11703 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11705 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11725 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11704 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;