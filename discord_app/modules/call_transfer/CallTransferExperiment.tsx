// === Module 11687: CallTransferExperiment ===

// Module 11687 (CallTransferExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

const apexExperiment = ApexExperiment.createApexExperiment({ name: "2026-11-remote-voice-controls", kind: "user", defaultConfig: { enabled: false, remoteControls: false }, variations: { 0: { enabled: false, remoteControls: false }, 1: { enabled: true, remoteControls: false }, 2: { enabled: true, remoteControls: true } } });
const result = size.fileFinishedImporting("modules/call_transfer/CallTransferExperiment.tsx");

export const CallTransferExperiment = apexExperiment;
export const NO_EXPOSURE = { autoTrackExposure: false };