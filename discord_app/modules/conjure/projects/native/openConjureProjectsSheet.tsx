// === Module 14346: openConjureProjectsSheet ===

// Module 14346 (openConjureProjectsSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10607 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14347 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5338 */;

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
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14350, dependencyMap.paths), "ConjureProjectsSheet");
};
export function showConjureProjectsSheet() {
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14350, dependencyMap.paths), "ConjureProjectsSheet");
}