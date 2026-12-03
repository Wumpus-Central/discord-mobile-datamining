// === Module 11348: showForLaterModal ===

// Module 11348 (showForLaterModal)
import asyncRequireImpl from "asyncRequireImpl" /* 2122 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5717 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11349 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 11350 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/saved_messages/native/showForLaterModal.tsx");

export function showForLaterModal(BOOKMARK) {
  if (BOOKMARK === SavedMessagesTypes.SavedMessageSortTypes.REMINDER) {
    MessageRemindersSeenStorage.markRemindersSeen();
    const tmpResult = MessageRemindersSeenStorage;
  }
  ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(11351, dependencyMap.paths), { type: BOOKMARK }, "for-later-modal", { presentation: "modal" });
  const obj = { type: BOOKMARK };
}