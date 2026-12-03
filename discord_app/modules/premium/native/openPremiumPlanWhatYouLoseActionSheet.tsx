// === Module 10131: openPremiumPlanWhatYouLoseActionSheet ===

// Module 10131 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2122 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5579 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  ActionSheetActionCreatorsDefault.hideActionSheet();
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(10132, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};