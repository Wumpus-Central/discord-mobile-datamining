// === Module 14532: openConjureProjectsSheet ===

// Module 14532 (openConjureProjectsSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10771 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14533 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5373 */;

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
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14536, dependencyMap.paths), "ConjureProjectsSheet");
};
export function showConjureProjectsSheet() {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14536, dependencyMap.paths), "ConjureProjectsSheet");
}