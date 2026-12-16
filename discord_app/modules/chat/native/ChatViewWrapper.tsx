// === Module 11786: ChatViewWrapper ===

// Module 11786 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11788 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11808 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11787 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;