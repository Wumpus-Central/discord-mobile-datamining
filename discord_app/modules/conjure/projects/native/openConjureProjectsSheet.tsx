// === Module 15030: openConjureProjectsSheet ===

// Module 15030 (openConjureProjectsSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11264 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 15031 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5550 */;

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
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(15034, dependencyMap.paths), "ConjureProjectsSheet");
};