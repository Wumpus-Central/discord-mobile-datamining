// === Module 11071: analytics ===

// Module 11071 (analytics)
import AnalyticsUtils from "AnalyticsUtils" /* 1258 */;
import noop from "module_19" /* 19 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("hooks/analytics.tsx");

export function useAnalyticsContext() {
  return noop.useContext(AnalyticsUtils.AnalyticsContext);
}