// discord_app/modules/dismissible_content/experiments/DcfUnchangedPoolRemovalExperiment.tsx
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const obj = {
  name: "2026-12-dcf-skip-rearbitration-on-unchanged-pool-removal",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: null,
};
const obj2 = { 1: null };
obj2[1] = { enabled: true };
obj.variations = obj2;
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting(
  "modules/dismissible_content/experiments/DcfUnchangedPoolRemovalExperiment.tsx",
);

export default apexExperiment;
