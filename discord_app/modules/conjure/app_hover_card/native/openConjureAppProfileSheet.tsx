// === Module 14928: openConjureAppProfileSheet ===

// Module 14928 (openConjureAppProfileSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const ConjureAppProfileSheet = "ConjureAppProfileSheet";
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/openConjureAppProfileSheet.tsx");

export default function openConjureAppProfileSheet(applicationId, guildId, ticket) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14929, dependencyMap.paths), ConjureAppProfileSheet, { applicationId, guildId, ticket });
};
export const CONJURE_APP_PROFILE_SHEET_KEY = "ConjureAppProfileSheet";