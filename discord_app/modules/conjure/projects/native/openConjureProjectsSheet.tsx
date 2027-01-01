// === Module 15215: openConjureProjectsSheet ===

// Module 15215 (openConjureProjectsSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11047 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 11551 */;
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
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(15216, dependencyMap.paths), "ConjureProjectsSheet");
};