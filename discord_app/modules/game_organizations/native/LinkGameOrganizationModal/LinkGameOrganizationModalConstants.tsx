// discord_app/modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationModalConstants.tsx
import ModalActionCreatorsDefault from "../../../../actions/ModalActionCreators.tsx";
import GameOrganizationsConstants from "../../GameOrganizationsConstants.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

({ LINK_GAME_ORGANIZATION_MODAL_KEY: c2, LinkGameOrganizationStep } = GameOrganizationsConstants);
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationModalConstants.tsx",
);

export const LinkGameOrganizationScenes = { NO_ORGANIZATIONS: "NO_ORGANIZATIONS" };
export function closeLinkGameOrganizationModal() {
  ModalActionCreatorsDefault.popWithKey(React2);
}
