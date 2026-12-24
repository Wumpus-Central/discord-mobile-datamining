// discord_app/modules/game_organization_invites/getGameOrganizationJoinViewImpressionStep.tsx
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants.tsx";
import size from "../../../_runtime/metro/00002__.js";

const constants = GameOrganizationInviteConstants.GameOrganizationInviteJoinImpressionSteps;
const result = size.fileFinishedImporting(
  "modules/game_organization_invites/getGameOrganizationJoinViewImpressionStep.tsx",
);

export default function getGameOrganizationJoinViewImpressionStep(arr) {
  if (null != arr) {
    if (!arr.some((eligible) => eligible.eligible)) {
      let VIEW = constants.NO_ELIGIBLE_CHARACTERS;
    }
    return VIEW;
  }
  VIEW = constants.VIEW;
}
