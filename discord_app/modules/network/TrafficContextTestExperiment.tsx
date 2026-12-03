// discord_app/modules/network/TrafficContextTestExperiment.tsx
import ApexExperiment from "../experiments/apex/index.tsx";
import size from "../../../_runtime/metro/00002__.js";

const apexExperiment = ApexExperiment.createApexExperiment({
  name: "2026-12-super-lettuce",
  kind: "user",
  defaultConfig: { tc: null },
  variations: { 0: { tc: null }, 1: { tc: "sl-v1" } },
});
const result = size.fileFinishedImporting("modules/network/TrafficContextTestExperiment.tsx");

export const SUPER_LETTUCE_TC = "sl-v1";
export const TrafficContextTestExperiment = apexExperiment;
