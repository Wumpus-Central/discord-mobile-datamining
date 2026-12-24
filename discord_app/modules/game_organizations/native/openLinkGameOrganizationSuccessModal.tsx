// === Module 21151: openLinkGameOrganizationSuccessModal ===

// Module 21151 (openLinkGameOrganizationSuccessModal)
import asyncRequireImpl from "asyncRequireImpl" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21129 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_SUCCESS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationSuccessModal.tsx");

export default function openLinkGameOrganizationSuccessModal(merged) {
  ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(21152, dependencyMap.paths), merged, closure_3);
};