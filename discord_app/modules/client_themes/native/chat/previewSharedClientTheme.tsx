// === Module 13268: previewSharedClientTheme ===

// Module 13268 (previewSharedClientTheme)
import asyncRequireImpl from "asyncRequireImpl" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(13269, dependencyMap.paths), "custom-theme-preview", { message: message.message, backdropKind: "none" });
}