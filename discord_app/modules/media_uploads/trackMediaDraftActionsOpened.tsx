// discord_app/modules/media_uploads/trackMediaDraftActionsOpened.tsx
import Constants from "../../Constants.tsx";
import AnalyticsUtilsDefault from "../../utils/AnalyticsUtils.tsx";
import size from "../../../_runtime/metro/00002__.js";

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/media_uploads/trackMediaDraftActionsOpened.tsx");

export const MediaDraftActionsSource = {
  DRAFT_ATTACHMENT: "draft_attachment",
  MEDIA_KEYBOARD: "media_keyboard",
  APPLICATION_COMMAND: "application_command",
};
export function trackMediaDraftActionsOpened(upload, source, analyticsLocation) {
  let mimeType;
  if ("" !== upload.mimeType) {
    mimeType = upload.mimeType;
  }
  AnalyticsUtilsDefault.track(AnalyticEvents.MEDIA_DRAFT_ACTIONS_OPENED, {
    mime_type: mimeType,
    source,
    location: analyticsLocation,
  });
}
