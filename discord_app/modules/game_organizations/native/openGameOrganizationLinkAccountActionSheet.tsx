// === Module 21143: openGameOrganizationLinkAccountActionSheet ===

// Module 21143 (openGameOrganizationLinkAccountActionSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21112 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_LINK_ACCOUNT_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openGameOrganizationLinkAccountActionSheet.tsx");

export default function openGameOrganizationLinkAccountActionSheet(arg0) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(12816, dependencyMap.paths), closure_3, arg0);
};