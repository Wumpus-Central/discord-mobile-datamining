// discord_app/modules/game_organizations/native/openGameOrganizationLinkAccountActionSheet.tsx
import asyncRequireImpl from "../../../../_runtime/02126_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import GameOrganizationsConstants from "../GameOrganizationsConstants.tsx";
import size from "../../../../_runtime/metro/00002__.js";

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_LINK_ACCOUNT_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/openGameOrganizationLinkAccountActionSheet.tsx",
);

export default function openGameOrganizationLinkAccountActionSheet(arg0) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(12530, dependencyMap.paths), closure_3, arg0);
}
