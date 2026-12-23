// === Module 10183: MediaDraftAnalytics ===

// Module 10183 (MediaDraftAnalytics)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/media_uploads/MediaDraftAnalytics.tsx");

export function trackMediaDraftEdited(arg0, analyticsLocation) {
  const obj2 = {};
  const merged = Object.assign(arg0);
  obj2.location = analyticsLocation;
  AnalyticsUtilsDefault.track(AnalyticEvents.MEDIA_DRAFT_EDITED, obj2);
}
export function trackMediaDraftUpdate(memo, spoiler2, SHARE_SHEET) {
  let spoiler;
  if (null != spoiler2.spoiler) {
    if (spoiler2.spoiler !== memo.spoiler) {
      spoiler = spoiler2.spoiler;
    }
  }
  const obj = { spoilered: spoiler, has_alt_text: null };
  let tmp2;
  if (null != spoiler2.description) {
    if (spoiler2.description !== memo.description) {
      tmp2 = spoiler2.description.trim().length > 0;
    }
  }
  obj.has_alt_text = tmp2;
  if (!tmp3) {
    const obj2 = {};
    const merged = Object.assign(obj);
    let mimeType;
    if ("" !== memo.mimeType) {
      mimeType = memo.mimeType;
    }
    obj2.mime_type = mimeType;
    const obj4 = {};
    const merged1 = Object.assign(obj2);
    obj4.location = SHARE_SHEET;
    AnalyticsUtilsDefault.track(AnalyticEvents.MEDIA_DRAFT_EDITED, obj4);
  }
  tmp3 = null == obj.spoilered && null == obj.has_alt_text;
}