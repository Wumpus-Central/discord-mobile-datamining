// === Module 14913: openConjureProjectsSheet ===

// Module 14913 (openConjureProjectsSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11150 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14914 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5453 */;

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
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14917, dependencyMap.paths), "ConjureProjectsSheet");
};