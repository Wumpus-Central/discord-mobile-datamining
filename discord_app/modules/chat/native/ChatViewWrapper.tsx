// === Module 11640: ChatViewWrapper ===

// Module 11640 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11642 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11662 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11641 */;
import size from "module_2" /* 2 */;

if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  let importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;