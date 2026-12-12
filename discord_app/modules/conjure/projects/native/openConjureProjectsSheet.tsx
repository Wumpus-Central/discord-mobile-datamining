// === Module 14635: openConjureProjectsSheet ===

// Module 14635 (openConjureProjectsSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10839 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14636 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5423 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/projects/native/openConjureProjectsSheet.tsx");

export default function openConjureProjectsSheet() {
  if ("success" === ConjureProjectStore.getOwnedProjectsFetchState()) {
    if (0 === obj.getListedConjureProjects().length) {
      openConjureHomeScreenDefault();
    }
    obj = useConjureProjectGroups;
  }
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14639, dependencyMap.paths), "ConjureProjectsSheet");
};