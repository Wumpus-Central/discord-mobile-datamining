// === Module 19515: useConjureServerProjects ===

// Module 19515 (useConjureServerProjects)
import util from "util" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import conjureServerProject from "conjureServerProject" /* 5425 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5423 */;

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/home/useConjureServerProjects.tsx");

export default function useConjureServerProjects(arg0) {
  _require = arg0;
  const obj = { participating: null, shared: null, fetchState: null };
  items = [arg0];
  obj.participating = require("useConjureHomeOwnProjects").useConjureProjectsByActivity(() => {
    const conjureServerProjects = conjureServerProject.getConjureServerProjects(closure_0);
    return conjureServerProjects.filter((item) => railProject.isRailProject(item));
  }, items);
  const obj2 = require("useConjureHomeOwnProjects");
  const items1 = [arg0];
  obj.shared = require("useConjureHomeOwnProjects").useConjureProjectsByActivity(() => {
    const conjureServerProjects = conjureServerProject.getConjureServerProjects(closure_0);
    return conjureServerProjects.filter((item) => !railProject.isRailProject(item));
  }, items1);
  const obj3 = require("useConjureHomeOwnProjects");
  const items2 = [ConjureProjectStore];
  const items3 = [arg0];
  obj.fetchState = require("initialize").useStateFromStores(items2, () => ConjureProjectStore.getGuildProjectsFetchState(closure_0), items3);
  return obj;
};
export function conjureHomeYourProjectsTitle(guildId, stateFromStores) {
  if (null == guildId) {
    const intl3 = util.intl;
    let stringResult = intl3.string(_modDef4381.w9wAEy);
  } else {
    if (null != stateFromStores) {
      if ("" !== stateFromStores) {
        const intl2 = util.intl;
        const obj = { server: stateFromStores };
        stringResult = intl2.formatToPlainString(_modDef4381["VwhCK/"], obj);
      }
    }
    const intl = util.intl;
    stringResult = intl.string(_modDef4381.edgGBJ);
  }
  return stringResult;
}