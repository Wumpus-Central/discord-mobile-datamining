// === Module 15761: AmpUpYourProfileNegativeTestExperiment ===

// Module 15761 (AmpUpYourProfileNegativeTestExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-12-amp-up-your-profile-negative-test", kind: "user", defaultConfig: { dismissOnNavigation: false }, variations: null };
const obj2 = { 2: null };
obj2[2] = { dismissOnNavigation: true };
obj.variations = obj2;
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/user_profile/experiments/AmpUpYourProfileNegativeTestExperiment.tsx");

export default apexExperiment;