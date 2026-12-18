// discord_app/modules/icymi/DiscoverFetchFailureTelemetry.tsx
import MonitoringAgentDefault from "../monitoring/MonitoringAgent.tsx";
import MetricEvents from "../../../discord_common/js/shared/shared-constants/MetricEvents.tsx";
import DiscoverFetchFailureReason from "DiscoverFetchFailureReason.tsx";
import size from "../../../_runtime/metro/00002__.js";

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
  } catch (err) {}
}
