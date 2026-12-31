// === Module 12269: ChatViewWrapper ===

// Module 12269 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 12271 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 12377 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12270 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;