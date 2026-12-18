// discord_app/modules/messages/native/long_press/showLongPressMessageActionSheet.tsx
import asyncRequireImpl from "../../../../../_runtime/02127_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const MessageLongPressActionSheet = "MessageLongPressActionSheet";
const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export const ACTION_SHEET_KEY = "MessageLongPressActionSheet";
export function showLongPressMessageActionSheet(arg0) {
  ActionSheetActionCreatorsDefault.openLazy(
    asyncRequireImpl(12262, dependencyMap.paths),
    MessageLongPressActionSheet,
    arg0,
  );
}
