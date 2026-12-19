// discord_app/modules/game_organizations/native/openGameOrganizationLinkUnavailableActionSheet.tsx
import asyncRequireImpl from "../../../../_runtime/02127_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import GameOrganizationsConstants from "../GameOrganizationsConstants.tsx";
import size from "../../../../_runtime/metro/00002__.js";

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_LINK_UNAVAILABLE_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/openGameOrganizationLinkUnavailableActionSheet.tsx",
);

export default function openGameOrganizationLinkUnavailableActionSheet(gameName, status) {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(12655, dependencyMap.paths), closure_3, {
    gameName,
    status,
  });
}
