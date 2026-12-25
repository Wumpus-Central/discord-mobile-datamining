// === Module 21133: LinkGameOrganizationModalConstants ===

// Module 21133 (LinkGameOrganizationModalConstants)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21130 */;
import size from "module_2" /* 2 */;

({ LINK_GAME_ORGANIZATION_MODAL_KEY: c2, LinkGameOrganizationStep } = GameOrganizationsConstants);
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationModalConstants.tsx");

export const LinkGameOrganizationScenes = { NO_ORGANIZATIONS: "NO_ORGANIZATIONS" };
export function closeLinkGameOrganizationModal() {
  ModalActionCreatorsDefault.popWithKey(React2);
}