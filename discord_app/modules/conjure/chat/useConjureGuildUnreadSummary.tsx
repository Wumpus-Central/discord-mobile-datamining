// === Module 18447: useConjureGuildUnreadSummary ===

// Module 18447 (useConjureGuildUnreadSummary)
import ConjureActionCreators from "ConjureActionCreators" /* 7808 */;
import noop from "module_19" /* 19 */;
import ReadStateStore from "ReadStateStore" /* 5430 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5421 */;

require = fn;
const ReadStateTypes = fn(6098).ReadStateTypes;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/chat/useConjureGuildUnreadSummary.tsx");

export default function useConjureGuildUnreadSummary(arg0) {
  items = [ReadStateStore, ConjureProjectStore];
  stateFromStoresArray = stateFromStoresArray(504).useStateFromStoresArray(items, () => {
    resourceIds = resourceIds.getResourceIds(constants.CONJURING_PROJECT);
    const found = resourceIds.filter((item) => {
      let result = null == project.getProject(item);
      if (result) {
        result = stateFromStoresArray(dependencyMap[5]).isConjureProjectUnread(item);
        const obj = stateFromStoresArray(dependencyMap[5]);
      }
      return result;
    });
    return found.sort();
  }, []);
  const items1 = [stateFromStoresArray];
  const effect = noop.useEffect(() => {
    if (stateFromStoresArray.length > 0) {
      const missingConjureProjects = ConjureActionCreators.loadMissingConjureProjects(tmp);
    }
  }, items1);
  let obj = stateFromStoresArray(504);
  return stateFromStoresArray(7813).useConjureUnreadSummary(arg0);
};