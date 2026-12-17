// === Module 12546: openConjureAppProfileSheet ===

// Module 12546 (openConjureAppProfileSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const ConjureAppProfileSheet = "ConjureAppProfileSheet";
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/openConjureAppProfileSheet.tsx");

export default function openConjureAppProfileSheet(applicationId, guildId, ticket, channelId) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(12547, dependencyMap.paths), ConjureAppProfileSheet, { applicationId, guildId, channelId, ticket });
};
export const CONJURE_APP_PROFILE_SHEET_KEY = "ConjureAppProfileSheet";