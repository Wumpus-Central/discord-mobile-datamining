// === Module 10052: EclairExperiment ===

// Module 10052 (EclairExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

const apexExperiment = ApexExperiment.createApexExperiment({ name: "2026-11-eclair", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } });
const result = size.fileFinishedImporting("modules/premium/experiments/EclairExperiment.tsx");

export const EclairExperiment = apexExperiment;
export function getIsEclairEnabled(getUserMaxFileSize) {
  return apexExperiment.getConfig({ location: getUserMaxFileSize }).enabled;
}