// === Module 5585: CertifiedDeviceStoreRemovalExperiment ===

// Module 5585 (CertifiedDeviceStoreRemovalExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

const config = ApexExperiment.createApexExperiment({ name: "2026-11-certified-device-store-removal", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } });
const result = size.fileFinishedImporting("modules/media_engine/CertifiedDeviceStoreRemovalExperiment.tsx");

export function getIsCertifiedDeviceStoreRemovalEnabled(CertifiedDeviceStore, autoTrackExposure) {
  return config.getConfig({ location: CertifiedDeviceStore }, { autoTrackExposure }).enabled;
}