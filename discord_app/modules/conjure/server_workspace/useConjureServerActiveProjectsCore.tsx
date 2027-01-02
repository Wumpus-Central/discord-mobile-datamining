// discord_app/modules/conjure/server_workspace/useConjureServerActiveProjectsCore.tsx
import conjureServerProject from "conjureServerProject.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

require = fn;
let closure_6 = [];
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/server_workspace/useConjureServerActiveProjectsCore.tsx");

export default function useConjureServerActiveProjectsCore(arg0, arg1, arg2) {
  let first = arg0;
  importDefault = arg1;
  let reduced = arg2;
  items = [arg1, arg0];
  const conjureProjectsByActivity = first(reduced[3]).useConjureProjectsByActivity(() => {
    if (closure_1) {
      let conjureServerProjects = conjureServerProject.getConjureServerProjects(first);
    } else {
      conjureServerProjects = closure_6;
    }
    return conjureServerProjects;
  }, items);
  let obj = first(reduced[3]);
  const items1 = [stateFromStoresArray1];
  const items2 = [conjureProjectsByActivity];
  const stateFromStoresArray = first(reduced[5]).useStateFromStoresArray(
    items1,
    () => conjureProjectsByActivity.filter((item) => railProject.isRailProject(item)),
    items2,
  );
  const tmp3 = require("useConjureActiveProjects")(stateFromStoresArray, arg2);
  noop = tmp3;
  const obj2 = first(reduced[5]);
  const items3 = [conjureProjectsByActivity];
  stateFromStoresArray1 = first(reduced[5]).useStateFromStoresArray(
    first(reduced[7]).CONJURE_SERVER_PROJECT_SIDEBAR_STORES,
    () => {
      const found = conjureProjectsByActivity.filter((id) => first(reduced[7]).isConjureServerProjectDismissed(id.id));
      return found.map((id) => id.id);
    },
    items3,
  );
  const obj3 = first(reduced[5]);
  const items4 = [conjureProjectsByActivity];
  const stateFromStoresArray2 = first(reduced[5]).useStateFromStoresArray(
    first(reduced[7]).CONJURE_SERVER_PROJECT_SIDEBAR_STORES,
    () => conjureProjectsByActivity.map((id) => first(reduced[7]).readConjureServerProjectRecentUntil(id.id)),
    items4,
  );
  let tmp5 = conjureProjectsByActivity(noop.useState(Date.now), 2);
  first = tmp5[0];
  importDefault = tmp5[1];
  reduced = stateFromStoresArray2.reduce((acc, item) => {
    let tmp = acc;
    if (null != item) {
      tmp = acc;
      if (item > first) {
        tmp = acc;
        if (item < acc) {
          tmp = item;
        }
      }
    }
    return tmp;
  }, Infinity);
  const items5 = [reduced];
  const effect = noop.useEffect(() => {
    if (reduced !== Infinity) {
      const _setTimeout = setTimeout;
      const _Date = Date;
      const timeout = setTimeout(() => closure_1_1(Date.now()), tmp - Date.now());
      return () => clearTimeout(closure_0);
    }
  }, items5);
  const items6 = [conjureProjectsByActivity, tmp3, stateFromStoresArray1, stateFromStoresArray2, first, arg2];
  return noop.useMemo(() => {
    set = new Set(closure_4);
    const set1 = new Set(stateFromStoresArray1);
    return conjureProjectsByActivity.filter((id, index) => {
      if (id.id === reduced) {
        return true;
      } else {
        let tmp5 = null != tmp3;
        if (tmp5) {
          tmp5 = tmp3 > first;
        }
        if (!tmp5) {
          let hasItem = set.has(id);
          if (hasItem) {
            hasItem = !set1.has(id.id);
          }
          tmp5 = hasItem;
        }
        return tmp5;
      }
    });
  }, items6);
}
