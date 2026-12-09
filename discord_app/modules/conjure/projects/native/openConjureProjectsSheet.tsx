// === Module 14557: openConjureProjectsSheet ===

// Module 14557 (openConjureProjectsSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10784 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14558 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5387 */;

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
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14561, dependencyMap.paths), "ConjureProjectsSheet");
};
export function showConjureProjectsSheet() {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14561, dependencyMap.paths), "ConjureProjectsSheet");
}