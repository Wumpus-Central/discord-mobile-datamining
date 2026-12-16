// === Module 20947: LinkGameOrganizationModalConstants ===

// Module 20947 (LinkGameOrganizationModalConstants)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20944 */;
import size from "module_2" /* 2 */;

let closure_2 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationModalConstants.tsx");

export const LinkGameOrganizationScenes = { SELECT_ORGANIZATION: "SELECT_ORGANIZATION", SELECT_CHANNELS: "SELECT_CHANNELS", REVIEW: "REVIEW", NO_ORGANIZATIONS: "NO_ORGANIZATIONS" };
export function closeLinkGameOrganizationModal() {
  ModalActionCreatorsDefault.popWithKey(closure_2);
}