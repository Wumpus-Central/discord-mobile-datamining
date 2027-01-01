// === Module 12280: ChatViewWrapper ===

// Module 12280 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 12282 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 12388 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12281 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;