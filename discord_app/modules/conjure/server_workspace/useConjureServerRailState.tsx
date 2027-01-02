// discord_app/modules/conjure/server_workspace/useConjureServerRailState.tsx
import noop from "../../../../_runtime/metro/00019__.js";
import UserGuildSettingsStore from "../../../stores/UserGuildSettingsStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

const require = fn;
let items = [];
items[HermesBuiltin.arraySpread(fn(11566).CONJURE_RAIL_ACTIVITY_STORES, 0)] = UserGuildSettingsStore;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/server_workspace/useConjureServerRailState.tsx");

export default function useConjureServerRailState(arg0) {
  _require = arg0;
  items = [arg0];
  return require("initialize").useStateFromStoresObject(
    items,
    () =>
      (function readConjureServerRailState(arg0) {
        let unreadCount = 0;
        let working = false;
        const iter = arg0[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          let obj = project;
          let tmp2 = nextResult;
          project = project.getProject(nextResult);
          let obj2 = closure_1_0(dependencyMap[3]);
          let conjureRailActivity = obj2.readConjureRailActivity(nextResult);
          if (!working) {
            let isRailProjectResult = "working" === conjureRailActivity;
            if (isRailProjectResult) {
              isRailProjectResult = null != project;
            }
            if (isRailProjectResult) {
              isRailProjectResult = obj.isRailProject(project);
            }
            working = isRailProjectResult;
          }
          let tmp4Result = closure_1_0(dependencyMap[6]);
          let result = tmp4Result.conjureServerProjectGuildId(project);
          let isMutedResult = null == result;
          if (!isMutedResult) {
            isMutedResult = muted.isMuted(tmp14);
          }
          if (!isMutedResult) {
            if ("unread" === conjureRailActivity) {
              let _Math = Math;
              let tmp4Result2 = closure_1_0(dependencyMap[8]);
              unreadCount = unreadCount + Math.max(1, tmp4Result2.getConjureProjectMentionCount(tmp2));
            }
          }
          continue;
        }
        return { unreadCount, working };
      })(closure_0),
    items,
  );
}
export function useConjureServerProjectIds(arg0) {
  _require = arg0;
  items = [ConjureProjectStore, require("ApexExperiment").ApexExperimentStore];
  const items1 = [arg0];
  return require("initialize").useStateFromStoresArray(
    items,
    () =>
      memo.flatMap((item) => {
        const conjureServerProjects = memo(dependencyMap[6]).getConjureServerProjects(item);
        if (0 !== conjureServerProjects.length) {
          if (tmpResult.isConjureGuildEnabledWithoutExposure(item, "ConjureServerRailState")) {
            const mapped = conjureServerProjects.map((id) => id.id);
          }
          return [];
        }
        const obj = memo(dependencyMap[6]);
      }),
    items1,
  );
}
export function useConjureServerOtherActiveUsers(id) {
  items = [id];
  const memo = noop.useMemo(() => {
    items = [memo];
    return items;
  }, items);
  const items1 = [ConjureProjectStore, memo(1456).ApexExperimentStore];
  const items2 = [memo];
  const stateFromStoresArray = memo(504).useStateFromStoresArray(
    items1,
    () =>
      memo.flatMap((item) => {
        const conjureServerProjects = memo(dependencyMap[6]).getConjureServerProjects(item);
        if (0 !== conjureServerProjects.length) {
          if (tmpResult.isConjureGuildEnabledWithoutExposure(item, "ConjureServerRailState")) {
            const mapped = conjureServerProjects.map((id) => id.id);
          }
          return [];
        }
        const obj = memo(dependencyMap[6]);
      }),
    items2,
  );
  let obj = memo(504);
  return memo(11533).useConjureOtherActiveUsersForProjects(stateFromStoresArray, id, { subscribePresence: true });
}
