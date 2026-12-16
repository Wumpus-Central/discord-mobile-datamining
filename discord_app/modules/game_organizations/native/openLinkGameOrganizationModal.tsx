// === Module 20950: openLinkGameOrganizationModal ===

// Module 20950 (openLinkGameOrganizationModal)
import asyncRequireImpl from "asyncRequireImpl" /* 2126 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20949 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationModal.tsx");

export default function openLinkGameOrganizationModal(arg0) {
  ({ game, gameOrganizations, error } = arg0);
  ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(20951, dependencyMap.paths), { game, gameOrganizations, error }, closure_3);
};