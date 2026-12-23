// discord_app/modules/premium/experiments/GenericUserOffersExperiment.tsx
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const apexExperiment = ApexExperiment.createApexExperiment({
  kind: "user",
  name: "2026-11-generic-user-offers",
  defaultConfig: { enabled: true },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
const result = size.fileFinishedImporting("modules/premium/experiments/GenericUserOffersExperiment.tsx");

export default apexExperiment;
export function isGenericOffersEnabled(location) {
  return apexExperiment.getConfig({ location }).enabled;
}
