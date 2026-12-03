// === Module 14856: openConjureAppProfileSheet ===

// Module 14856 (openConjureAppProfileSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const ConjureAppProfileSheet = "ConjureAppProfileSheet";
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/openConjureAppProfileSheet.tsx");

export default function openConjureAppProfileSheet(applicationId, guildId, ticket) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14857, dependencyMap.paths), ConjureAppProfileSheet, { applicationId, guildId, ticket });
};
export const CONJURE_APP_PROFILE_SHEET_KEY = "ConjureAppProfileSheet";