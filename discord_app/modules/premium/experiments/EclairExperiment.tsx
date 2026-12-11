// === Module 9979: EclairExperiment ===

// Module 9979 (EclairExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

const apexExperiment = ApexExperiment.createApexExperiment({ name: "2026-11-eclair", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } });
const result = size.fileFinishedImporting("modules/premium/experiments/EclairExperiment.tsx");

export const EclairExperiment = apexExperiment;
export function getIsEclairEnabled(PremiumUpsellUploadDescription) {
  return apexExperiment.getConfig({ location: PremiumUpsellUploadDescription }).enabled;
}