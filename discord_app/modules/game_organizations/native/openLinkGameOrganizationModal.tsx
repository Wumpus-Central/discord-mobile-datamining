// === Module 21116: openLinkGameOrganizationModal ===

// Module 21116 (openLinkGameOrganizationModal)
import asyncRequireImpl from "asyncRequireImpl" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21115 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationModal.tsx");

export default function openLinkGameOrganizationModal(arg0) {
  ({ game, guildId, gameOrganizations } = arg0);
  ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(21117, dependencyMap.paths), { game, guildId, gameOrganizations }, closure_3);
};