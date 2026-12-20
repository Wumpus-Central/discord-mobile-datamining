// === Module 20999: openLinkGameOrganizationChannelActionSheet ===

// Module 20999 (openLinkGameOrganizationChannelActionSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20985 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_CHANNEL_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/openLinkGameOrganizationChannelActionSheet.tsx");

export default function openLinkGameOrganizationChannelActionSheet(arg0) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(21000, dependencyMap.paths), closure_3, arg0);
};