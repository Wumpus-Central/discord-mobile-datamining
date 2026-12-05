// === Module 11567: ChatViewWrapper ===

// Module 11567 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11569 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11585 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11568 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;