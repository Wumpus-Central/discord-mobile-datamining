// === Module 15805: MobileShareSheetAttachmentEditingExperiment ===

// Module 15805 (MobileShareSheetAttachmentEditingExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

const apexExperiment = ApexExperiment.createApexExperiment({ name: "2026-12-mobile-share-sheet-attachment-editing", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } });
const result = size.fileFinishedImporting("modules/share/native/MobileShareSheetAttachmentEditingExperiment.tsx");

export default apexExperiment;