// discord_app/modules/network/TrafficContextExperiments.tsx
import ApexExperiment_mod from "../experiments/apex/index.tsx";
import size from "../../../_runtime/metro/00002__.js";

const obj = { tc: null };
const obj2 = { tc: "sl-v1" };
let ApexExperiment = ApexExperiment_mod;
const apexExperiment = ApexExperiment.createApexExperiment({
  name: "2026-12-super-lettuce",
  kind: "user",
  defaultConfig: obj,
  variations: { 0: obj, 1: obj2 },
});
let ApexExperiment = ApexExperiment_mod;
const apexExperiment1 = ApexExperiment.createApexExperiment({
  name: "2026-12-mega-lettuce",
  kind: "user",
  defaultConfig: obj,
  variations: { 0: obj, 1: obj, 2: obj2, 3: obj2, 4: obj2, 5: obj2, 6: obj2, 7: obj2, 8: obj2, 9: obj2, 10: obj2 },
});
const result = size.fileFinishedImporting("modules/network/TrafficContextExperiments.tsx");

export const TC_HEADER_VALUE = "sl-v1";
export const TrafficContextTestExperiment = apexExperiment;
export const TrafficContextRoutingExperiment = apexExperiment1;
