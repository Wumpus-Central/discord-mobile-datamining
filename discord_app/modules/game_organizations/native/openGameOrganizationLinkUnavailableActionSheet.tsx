// === Module 21015: openGameOrganizationLinkUnavailableActionSheet ===

// Module 21015 (openGameOrganizationLinkUnavailableActionSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20983 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_LINK_UNAVAILABLE_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openGameOrganizationLinkUnavailableActionSheet.tsx");

export default function openGameOrganizationLinkUnavailableActionSheet(gameName, status) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(12655, dependencyMap.paths), closure_3, { gameName, status });
};