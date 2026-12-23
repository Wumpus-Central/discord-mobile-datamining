// === Module 15032: openConjureProjectsSheet ===

// Module 15032 (openConjureProjectsSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11266 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 15033 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;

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
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(15036, dependencyMap.paths), "ConjureProjectsSheet");
};