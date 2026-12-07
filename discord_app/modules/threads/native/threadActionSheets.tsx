// === Module 11497: threadActionSheets ===

// Module 11497 (threadActionSheets)
import asyncRequireImpl from "asyncRequireImpl" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(11498, dependencyMap.paths), "ThreadNotificationsBottomSheet", { channel });
}