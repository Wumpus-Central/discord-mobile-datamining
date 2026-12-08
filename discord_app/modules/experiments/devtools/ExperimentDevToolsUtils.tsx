// === Module 5816: ExperimentDevToolsUtils ===

// Module 5816 (ExperimentDevToolsUtils)
import ExperimentManager from "ExperimentManager" /* 5613 */;
import experiment2 from "experiment" /* 5817 */;
import size from "module_2" /* 2 */;

const obj = { id: -1, label: "Not Eligible", shortLabel: "Not Eligible", type: experiment2.Variation_Type.OVERRIDE };
const result = size.fileFinishedImporting("modules/experiments/devtools/ExperimentDevToolsUtils.tsx");

export function getExperimentVariantsForDevTools(experiment) {
  if (experiment.system !== ExperimentManager.ExperimentSystem.APEX) {
    let variants = experiment.variants;
  } else {
    items = [obj];
    variants = items.concat(experiment.variants);
  }
  return variants;
}