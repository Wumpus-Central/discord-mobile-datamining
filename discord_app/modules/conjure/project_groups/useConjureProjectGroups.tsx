// === Module 15104: useConjureProjectGroups ===

// Module 15104 (useConjureProjectGroups)
import conjureProjectGroups from "conjureProjectGroups" /* 15105 */;
import filterConjureProjectsByName from "filterConjureProjectsByName" /* 15106 */;
import noop from "module_19" /* 19 */;
import SortedGuildStore from "SortedGuildStore" /* 6263 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;

const require = globalThis.__r;

require = fn;
function getListedConjureProjects() {
  return ConjureProjectStore.getRailProjects();
}
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/project_groups/useConjureProjectGroups.tsx");

export default function useConjureProjectGroups(arg0) {
  _require = arg0;
  conjureProjectsByActivity = require("useConjureHomeOwnProjects").useConjureProjectsByActivity(getListedConjureProjects);
  let obj = require("useConjureHomeOwnProjects");
  items = [stateFromStores];
  const stateFromStoresArray = require("initialize").useStateFromStoresArray(items, () => stateFromStores.getFlattenedGuildIds());
  let obj2 = require("initialize");
  const items1 = [UserStore];
  stateFromStores = require("initialize").useStateFromStores(items1, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const items2 = [conjureProjectsByActivity, stateFromStoresArray, stateFromStores, arg0];
  return stateFromStoresArray.useMemo(() => {
    const obj = {};
    const obj2 = conjureProjectGroups;
    const merged = Object.assign(obj2.groupConjureProjects(filterConjureProjectsByName.filterConjureProjectsByName(conjureProjectsByActivity, closure_0), stateFromStoresArray, stateFromStores));
    obj.hasProjects = conjureProjectsByActivity.length > 0;
    return obj;
  }, items2);
};
export { getListedConjureProjects };