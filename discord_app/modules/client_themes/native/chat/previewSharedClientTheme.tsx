// === Module 12855: previewSharedClientTheme ===

// Module 12855 (previewSharedClientTheme)
import asyncRequireImpl from "asyncRequireImpl" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(12856, dependencyMap.paths), "custom-theme-preview", { message: message.message, backdropKind: "none" });
}