// === Module 14414: openConjureProjectsSheet ===

// Module 14414 (openConjureProjectsSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10674 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14415 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5402 */;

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
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14418, dependencyMap.paths), "ConjureProjectsSheet");
};
export function showConjureProjectsSheet() {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14418, dependencyMap.paths), "ConjureProjectsSheet");
}