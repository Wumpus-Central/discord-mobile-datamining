// discord_app/modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationModalConstants.tsx
import ModalActionCreatorsDefault from "../../../../actions/ModalActionCreators.tsx";
import GameOrganizationsConstants from "../../GameOrganizationsConstants.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

let closure_2 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_MODAL_KEY;
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationModalConstants.tsx",
);

export const LinkGameOrganizationScenes = {
  SELECT_ORGANIZATION: "SELECT_ORGANIZATION",
  SELECT_CHANNELS: "SELECT_CHANNELS",
  REVIEW: "REVIEW",
  NO_ORGANIZATIONS: "NO_ORGANIZATIONS",
};
export function closeLinkGameOrganizationModal() {
  ModalActionCreatorsDefault.popWithKey(closure_2);
}
