// discord_app/modules/game_organizations/getLinkGameOrganizationSteps.tsx
import GameOrganizationsConstants from "GameOrganizationsConstants.tsx";
import size from "../../../_runtime/metro/00002__.js";

const LinkGameOrganizationStep = GameOrganizationsConstants.LinkGameOrganizationStep;
const items = [, ,];
({ SELECT_ORGANIZATION: arr[0], SELECT_CHANNELS: arr[1], REVIEW: arr[2] } = LinkGameOrganizationStep);
let closure_2 = items.filter((item) => item !== LinkGameOrganizationStep.SELECT_CHANNELS);
const result = size.fileFinishedImporting("modules/game_organizations/getLinkGameOrganizationSteps.tsx");

export default function getLinkGameOrganizationSteps(channels) {
  let tmp = null == channels;
  if (!tmp) {
    tmp = channels.channels.length > 0;
  }
  return tmp ? items : closure_2;
}
export function hasSelectChannelsStep(channels) {
  let tmp = null == channels;
  if (!tmp) {
    tmp = channels.channels.length > 0;
  }
  return tmp;
}
