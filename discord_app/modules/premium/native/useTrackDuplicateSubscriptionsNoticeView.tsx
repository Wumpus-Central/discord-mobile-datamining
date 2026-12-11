// === Module 14154: useTrackDuplicateSubscriptionsNoticeView ===

// Module 14154 (useTrackDuplicateSubscriptionsNoticeView)
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import noop from "module_19" /* 19 */;

const AnalyticEvents = fn(1071).AnalyticEvents;
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/native/useTrackDuplicateSubscriptionsNoticeView.tsx");

export default function useTrackDuplicateSubscriptionsNoticeView(arg0, location_stack) {
  closure_0 = arg0;
  noop = noop.useRef(false);
  items = [arg0, location_stack];
  const effect = noop.useEffect(() => {
    if (closure_0) {
      if (!ref.current) {
        ref.current = true;
        const obj2 = { type: "subscription_settings_duplicate_subscriptions", location_stack };
        AnalyticsUtilsDefault.track(AnalyticEvents.TOOLTIP_VIEWED, obj2);
      }
    } else {
      ref.current = false;
    }
  }, items);
};