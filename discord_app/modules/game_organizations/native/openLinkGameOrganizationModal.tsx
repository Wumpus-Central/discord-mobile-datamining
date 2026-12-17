// discord_app/modules/game_organizations/native/openLinkGameOrganizationModal.tsx
import asyncRequireImpl from "../../../../_runtime/02127_asyncRequireImpl.js";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import GameOrganizationsConstants from "../GameOrganizationsConstants.tsx";
import size from "../../../../_runtime/metro/00002__.js";

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationModal.tsx");

export default function openLinkGameOrganizationModal(arg0) {
  ({ game, guildId, gameOrganizations, error } = arg0);
  ModalActionCreatorsDefault.pushLazy(
    asyncRequireImpl(20980, dependencyMap.paths),
    { game, guildId, gameOrganizations, error },
    closure_3,
  );
}
