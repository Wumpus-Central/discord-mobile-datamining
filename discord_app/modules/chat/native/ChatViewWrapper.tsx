// === Module 11798: ChatViewWrapper ===

// Module 11798 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11800 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11820 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11799 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;