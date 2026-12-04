// === Module 20266: TrafficContextHeader ===

// Module 20266 (TrafficContextHeader)
import TrafficContextTestExperiment2 from "TrafficContextTestExperiment" /* 20267 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/network/TrafficContextHeader.tsx");

export const TRAFFIC_CONTEXT_HEADER = "X-Discord-TC";
export function getTrafficContextHeaderValue() {
  const TrafficContextTestExperiment = TrafficContextTestExperiment2.TrafficContextTestExperiment;
  return TrafficContextTestExperiment.getConfig({ location: "api_request_tc" }, { autoTrackExposure: false }).tc;
}