// === Module 14798: openConjureProjectsSheet ===

// Module 14798 (openConjureProjectsSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10971 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14799 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5481 */;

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
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14802, dependencyMap.paths), "ConjureProjectsSheet");
};