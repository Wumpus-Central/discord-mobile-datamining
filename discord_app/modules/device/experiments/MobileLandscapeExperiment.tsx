// === Module 21103: MobileLandscapeExperiment ===

// Module 21103 (MobileLandscapeExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

const config = ApexExperiment.createApexExperiment({ name: "2026-12-mobile-landscape", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } });
const result = size.fileFinishedImporting("modules/device/experiments/MobileLandscapeExperiment.tsx");

export function getIsMobileLandscapeEnabled(location) {
  return config.getConfig({ location }).enabled;
}