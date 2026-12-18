// === Module 9107: DiscoverFetchFailureTelemetry ===

// Module 9107 (DiscoverFetchFailureTelemetry)
import MonitoringAgentDefault from "MonitoringAgent" /* 6091 */;
import MetricEvents from "MetricEvents" /* 6096 */;
import DiscoverFetchFailureReason from "DiscoverFetchFailureReason" /* 9105 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/icymi/DiscoverFetchFailureTelemetry.tsx");

export function reportDiscoverFetchFailure(arg0, arg1) {
  try {
    const _HermesInternal = HermesInternal;
    items = ["reason:" + arg0];
    if ("unknown" === arg0) {
      const _HermesInternal2 = HermesInternal;
      arr2.push("error_kind:" + DiscoverFetchFailureReason.getDiscoverFetchFailureErrorKind(arg1));
    }
    const obj3 = { name: MetricEvents.MetricEvents.DISCOVER_FETCH_FAILED, tags: items };
    MonitoringAgentDefault.increment(obj3);
    arr2 = items;
  } catch (err) {
  }
}