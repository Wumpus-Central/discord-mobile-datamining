// === Module 14307: openConjureProjectsSheet ===

// Module 14307 (openConjureProjectsSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2122 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5579 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10606 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14308 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5335 */;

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
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14311, dependencyMap.paths), "ConjureProjectsSheet");
};
export function showConjureProjectsSheet() {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14311, dependencyMap.paths), "ConjureProjectsSheet");
}