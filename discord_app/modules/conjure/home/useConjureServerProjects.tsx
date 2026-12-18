// discord_app/modules/conjure/home/useConjureServerProjects.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4462 from "../intl/ConjureUntranslated.messages.js";
import conjureServerProject from "../server_workspace/conjureServerProject.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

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
  obj.fetchState = require("initialize").useStateFromStores(
    items2,
    () => ConjureProjectStore.getGuildProjectsFetchState(closure_0),
    items3,
  );
  return obj;
}
export function conjureHomeYourProjectsTitle(guildId, stateFromStores) {
  if (null == guildId) {
    const intl3 = util.intl;
    let stringResult = intl3.string(_modDef4462.w9wAEy);
  } else {
    if (null != stateFromStores) {
      if ("" !== stateFromStores) {
        const intl2 = util.intl;
        const obj = { server: stateFromStores };
        stringResult = intl2.formatToPlainString(_modDef4462["VwhCK/"], obj);
      }
    }
    const intl = util.intl;
    stringResult = intl.string(_modDef4462.edgGBJ);
  }
  return stringResult;
}
