// === Module 14726: openConjureProjectsSheet ===

// Module 14726 (openConjureProjectsSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10941 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14727 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5489 */;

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
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14730, dependencyMap.paths), "ConjureProjectsSheet");
};