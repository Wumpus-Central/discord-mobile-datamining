// === Module 12137: ChatViewWrapper ===

// Module 12137 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 12139 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 12240 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12138 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;