// === Module 14767: openConjureProjectsSheet ===

// Module 14767 (openConjureProjectsSheet)
import asyncRequireImpl from "asyncRequireImpl" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10953 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14768 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5495 */;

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
  ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(14771, dependencyMap.paths), "ConjureProjectsSheet");
};