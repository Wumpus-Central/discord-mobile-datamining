// discord_app/modules/explicit_media_redaction/experiments/PerUploadSensitiveMediaFeedbackExperiment.tsx
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

let closure_0 = ApexExperiment.createApexExperiment({
  name: "2026-12-per-upload-sensitive-media-feedback",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
const result = size.fileFinishedImporting(
  "modules/explicit_media_redaction/experiments/PerUploadSensitiveMediaFeedbackExperiment.tsx",
);

export function shouldRequirePerUploadSelection(length) {
  return length > 1;
}
