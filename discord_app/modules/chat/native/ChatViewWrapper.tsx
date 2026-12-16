// === Module 11788: ChatViewWrapper ===

// Module 11788 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11790 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11810 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11789 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;