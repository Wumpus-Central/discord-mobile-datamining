// discord_app/modules/media_engine/CertifiedDeviceStoreRemovalExperiment.tsx
import ApexExperiment from "../experiments/apex/index.tsx";
import size from "../../../_runtime/metro/00002__.js";

const config = ApexExperiment.createApexExperiment({
  name: "2026-11-certified-device-store-removal",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
const result = size.fileFinishedImporting("modules/media_engine/CertifiedDeviceStoreRemovalExperiment.tsx");

export function getIsCertifiedDeviceStoreRemovalEnabled(CertifiedDeviceStore, autoTrackExposure) {
  return config.getConfig({ location: CertifiedDeviceStore }, { autoTrackExposure }).enabled;
}
