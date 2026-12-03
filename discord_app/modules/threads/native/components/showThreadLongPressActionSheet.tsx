// === Module 18025: showThreadLongPressActionSheet ===

// Module 18025 (showThreadLongPressActionSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2122 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5579 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/components/showThreadLongPressActionSheet.tsx");

export default function showThreadLongPressActionSheet(channelId) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(18026, dependencyMap.paths), "ThreadLongPressActionSheet", {
    channelId,
    onClose() {
      ActionSheetActionCreatorsDefault.hideActionSheet("ThreadLongPressActionSheet");
    }
  });
};