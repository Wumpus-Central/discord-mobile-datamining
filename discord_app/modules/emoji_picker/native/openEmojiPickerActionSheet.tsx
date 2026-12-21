// === Module 11859: openEmojiPickerActionSheet ===

// Module 11859 (openEmojiPickerActionSheet)
import EmojiConstants from "EmojiConstants" /* 1394 */;
import asyncRequireImpl from "asyncRequireImpl" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import emojis_EmojiActionCreators from "emojis/EmojiActionCreators" /* 11483 */;
import size from "module_2" /* 2 */;

const EmojiInteractionPoint = EmojiConstants.EmojiInteractionPoint;
const EmojiPickerActionSheet = "EmojiPickerActionSheet";
let result = size.fileFinishedImporting("modules/emoji_picker/native/openEmojiPickerActionSheet.tsx");

export const EMOJI_PICKER_ACTION_SHEET_KEY = "EmojiPickerActionSheet";
export function openEmojiPickerActionSheet(arg0, stack) {
  const result = emojis_EmojiActionCreators.initiateEmojiInteraction(EmojiInteractionPoint.EmojiPickerActionSheetOpened);
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(11860, dependencyMap.paths), EmojiPickerActionSheet, arg0, stack);
}