// === Module 14716: openConjureProjectsSheet ===

// Module 14716 (openConjureProjectsSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10935 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14717 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5486 */;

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
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14720, dependencyMap.paths), "ConjureProjectsSheet");
};