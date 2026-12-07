// discord_app/modules/premium/experiments/EclairExperiment.tsx
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const apexExperiment = ApexExperiment.createApexExperiment({
  name: "2026-11-eclair",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
const result = size.fileFinishedImporting("modules/premium/experiments/EclairExperiment.tsx");

export const EclairExperiment = apexExperiment;
export function getIsEclairEnabled(PremiumUpsellUploadDescription) {
  return apexExperiment.getConfig({ location: PremiumUpsellUploadDescription }).enabled;
}
