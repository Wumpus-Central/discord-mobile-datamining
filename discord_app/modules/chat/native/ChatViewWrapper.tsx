// === Module 12130: ChatViewWrapper ===

// Module 12130 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 12132 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 12152 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12131 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;