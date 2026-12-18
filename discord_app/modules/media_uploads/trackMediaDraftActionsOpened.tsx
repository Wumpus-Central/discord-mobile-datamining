// === Module 11603: trackMediaDraftActionsOpened ===

// Module 11603 (trackMediaDraftActionsOpened)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/media_uploads/trackMediaDraftActionsOpened.tsx");

export const MediaDraftActionsSource = { DRAFT_ATTACHMENT: "draft_attachment", MEDIA_KEYBOARD: "media_keyboard", APPLICATION_COMMAND: "application_command" };
export function trackMediaDraftActionsOpened(upload, source, analyticsLocation) {
  let mimeType;
  if ("" !== upload.mimeType) {
    mimeType = upload.mimeType;
  }
  AnalyticsUtilsDefault.track(AnalyticEvents.MEDIA_DRAFT_ACTIONS_OPENED, { mime_type: mimeType, source, location: analyticsLocation });
}