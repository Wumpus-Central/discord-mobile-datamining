// === Module 11231: showEmojiActionSheet ===

// Module 11231 (showEmojiActionSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(11232, dependencyMap.paths), "MessageEmojiActionSheet", { emojiNode }, "stack");
};