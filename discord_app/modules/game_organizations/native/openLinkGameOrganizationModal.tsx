// === Module 20979: openLinkGameOrganizationModal ===

// Module 20979 (openLinkGameOrganizationModal)
import asyncRequireImpl from "asyncRequireImpl" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20978 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationModal.tsx");

export default function openLinkGameOrganizationModal(arg0) {
  ({ game, guildId, gameOrganizations, error } = arg0);
  ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(20980, dependencyMap.paths), { game, guildId, gameOrganizations, error }, closure_3);
};