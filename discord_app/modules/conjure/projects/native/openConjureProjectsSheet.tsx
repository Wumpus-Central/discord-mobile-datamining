// === Module 14523: openConjureProjectsSheet ===

// Module 14523 (openConjureProjectsSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10761 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14524 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5370 */;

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
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14527, dependencyMap.paths), "ConjureProjectsSheet");
};
export function showConjureProjectsSheet() {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14527, dependencyMap.paths), "ConjureProjectsSheet");
}