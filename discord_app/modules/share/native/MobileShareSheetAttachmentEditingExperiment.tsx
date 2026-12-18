// discord_app/modules/share/native/MobileShareSheetAttachmentEditingExperiment.tsx
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const apexExperiment = ApexExperiment.createApexExperiment({
  name: "2026-12-mobile-share-sheet-attachment-editing",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
const result = size.fileFinishedImporting("modules/share/native/MobileShareSheetAttachmentEditingExperiment.tsx");

export default apexExperiment;
