// === Module 13025: openGameOrganizationJoinOutcomeModal ===

// Module 13025 (openGameOrganizationJoinOutcomeModal)
import asyncRequireImpl from "asyncRequireImpl" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 12171 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeModal.tsx");

export default function openGameOrganizationJoinOutcomeModal(code, result) {
  ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(13026, dependencyMap.paths), { code, result }, closure_3);
};