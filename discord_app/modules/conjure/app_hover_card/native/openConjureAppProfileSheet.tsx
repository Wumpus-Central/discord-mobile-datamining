// discord_app/modules/conjure/app_hover_card/native/openConjureAppProfileSheet.tsx
import asyncRequireImpl from "../../../../../_runtime/02124_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const ConjureAppProfileSheet = "ConjureAppProfileSheet";
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/openConjureAppProfileSheet.tsx");

export default function openConjureAppProfileSheet(applicationId, guildId, ticket) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14929, dependencyMap.paths), ConjureAppProfileSheet, {
    applicationId,
    guildId,
    ticket,
  });
}
export const CONJURE_APP_PROFILE_SHEET_KEY = "ConjureAppProfileSheet";
