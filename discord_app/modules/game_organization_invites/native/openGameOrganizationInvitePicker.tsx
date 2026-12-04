// === Module 11995: openGameOrganizationInvitePicker ===

// Module 11995 (openGameOrganizationInvitePicker)
import asyncRequireImpl from "asyncRequireImpl" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11400 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_INVITE_PICKER_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationInvitePicker.tsx");

export default function openGameOrganizationInvitePicker(userId, source) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(11996, dependencyMap.paths), closure_3, { userId, source });
};