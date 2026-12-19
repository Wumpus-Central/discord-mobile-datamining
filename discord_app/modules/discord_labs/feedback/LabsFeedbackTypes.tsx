// discord_app/modules/discord_labs/feedback/LabsFeedbackTypes.tsx
import size from "../../../../_runtime/metro/00002__.js";

const obj = {
  POST_DISABLE: "post_disable",
  USAGE_TRIGGER: "usage_trigger",
  CHECK_IN: "check_in",
  LAB_ENDING: "lab_ending",
  TOOLBAR_ICON: "toolbar_icon",
  ROW_LINK: "row_link",
};
const items = [, , ,];
({ POST_DISABLE: arr[0], USAGE_TRIGGER: arr[1], CHECK_IN: arr[2], LAB_ENDING: arr[3] } = obj);
const result = size.fileFinishedImporting("modules/discord_labs/feedback/LabsFeedbackTypes.tsx");

export const LabFeedbackSurface = obj;
export const ACTIVE_SURFACES_BY_PRIORITY = items;
export function isActiveSurface(surface) {
  return items.includes(surface);
}
