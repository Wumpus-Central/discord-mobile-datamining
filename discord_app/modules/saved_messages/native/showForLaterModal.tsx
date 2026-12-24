// === Module 12034: showForLaterModal ===

// Module 12034 (showForLaterModal)
import asyncRequireImpl from "asyncRequireImpl" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 12035 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 12036 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/saved_messages/native/showForLaterModal.tsx");

export function showForLaterModal(BOOKMARK) {
  if (BOOKMARK === SavedMessagesTypes.SavedMessageSortTypes.REMINDER) {
    MessageRemindersSeenStorage.markRemindersSeen();
    const tmpResult = MessageRemindersSeenStorage;
  }
  ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(12037, dependencyMap.paths), { type: BOOKMARK }, "for-later-modal", { presentation: "modal" });
  const obj = { type: BOOKMARK };
}