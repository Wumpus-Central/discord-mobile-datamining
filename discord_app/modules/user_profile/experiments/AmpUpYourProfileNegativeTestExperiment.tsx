// discord_app/modules/user_profile/experiments/AmpUpYourProfileNegativeTestExperiment.tsx
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const obj = {
  name: "2026-12-amp-up-your-profile-negative-test",
  kind: "user",
  defaultConfig: { dismissOnNavigation: false },
  variations: null,
};
const obj2 = { 1: null };
obj2[1] = { dismissOnNavigation: true };
obj.variations = obj2;
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting(
  "modules/user_profile/experiments/AmpUpYourProfileNegativeTestExperiment.tsx",
);

export default apexExperiment;
