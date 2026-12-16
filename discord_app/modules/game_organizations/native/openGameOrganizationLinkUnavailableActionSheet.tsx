// === Module 20957: openGameOrganizationLinkUnavailableActionSheet ===

// Module 20957 (openGameOrganizationLinkUnavailableActionSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20944 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_LINK_UNAVAILABLE_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openGameOrganizationLinkUnavailableActionSheet.tsx");

export default function openGameOrganizationLinkUnavailableActionSheet(gameName, status) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(12527, dependencyMap.paths), closure_3, { gameName, status });
};