// === Module 5086: DcfUnchangedPoolRemovalExperiment ===

// Module 5086 (DcfUnchangedPoolRemovalExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-12-dcf-skip-rearbitration-on-unchanged-pool-removal", kind: "user", defaultConfig: { enabled: false }, variations: null };
const obj2 = { 1: null };
obj2[1] = { enabled: true };
obj.variations = obj2;
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/dismissible_content/experiments/DcfUnchangedPoolRemovalExperiment.tsx");

export default apexExperiment;