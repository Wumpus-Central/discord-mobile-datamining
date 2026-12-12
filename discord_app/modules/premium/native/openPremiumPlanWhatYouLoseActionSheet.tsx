// === Module 10326: openPremiumPlanWhatYouLoseActionSheet ===

// Module 10326 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  ActionSheetActionCreatorsDefault.hideActionSheet();
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(10327, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};