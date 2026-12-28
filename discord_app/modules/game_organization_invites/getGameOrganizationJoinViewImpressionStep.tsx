// === Module 12791: getGameOrganizationJoinViewImpressionStep ===

// Module 12791 (getGameOrganizationJoinViewImpressionStep)
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 12015 */;
import size from "module_2" /* 2 */;

const constants = GameOrganizationInviteConstants.GameOrganizationInviteJoinImpressionSteps;
const result = size.fileFinishedImporting("modules/game_organization_invites/getGameOrganizationJoinViewImpressionStep.tsx");

export default function getGameOrganizationJoinViewImpressionStep(arr) {
  if (null != arr) {
    if (!arr.some((eligible) => eligible.eligible)) {
      let VIEW = constants.NO_ELIGIBLE_CHARACTERS;
    }
    return VIEW;
  }
  VIEW = constants.VIEW;
};