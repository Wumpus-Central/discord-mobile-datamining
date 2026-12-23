// === Module 13069: PerUploadSensitiveMediaFeedbackExperiment ===

// Module 13069 (PerUploadSensitiveMediaFeedbackExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

let closure_0 = ApexExperiment.createApexExperiment({ name: "2026-12-per-upload-sensitive-media-feedback", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } });
const result = size.fileFinishedImporting("modules/explicit_media_redaction/experiments/PerUploadSensitiveMediaFeedbackExperiment.tsx");

export function shouldRequirePerUploadSelection(length) {
  return length > 1;
}