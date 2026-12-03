// discord_app/modules/network/TrafficContextHeader.tsx
import TrafficContextTestExperiment2 from "TrafficContextTestExperiment.tsx";
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/network/TrafficContextHeader.tsx");

export const TRAFFIC_CONTEXT_HEADER = "X-Discord-TC";
export function getTrafficContextHeaderValue() {
  const TrafficContextTestExperiment = TrafficContextTestExperiment2.TrafficContextTestExperiment;
  return TrafficContextTestExperiment.getConfig({ location: "api_request_tc" }, { autoTrackExposure: false }).tc;
}
