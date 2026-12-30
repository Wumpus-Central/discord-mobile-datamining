// discord_app/modules/conjure/project_groups/useConjureActiveProjectGroups.tsx
import conjureHomeProjectOrder from "../home/conjureHomeProjectOrder.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import UserSettingsProtoStore from "../../user_settings/UserSettingsProtoStore.tsx";
import SortedGuildStore from "../../../stores/SortedGuildStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

require = fn;
let c9 = 86400000;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/project_groups/useConjureActiveProjectGroups.tsx");

export default function useConjureActiveProjectGroups(arg0) {
  _require = arg0;
  const conjureProjectsByActivity = require("useConjureHomeOwnProjects").useConjureProjectsByActivity(
    require("useConjureProjectGroups").getListedConjureProjects,
  );
  const tmp2 = conjureProjectsByActivity(15190)(conjureProjectsByActivity, null);
  dependencyMap = tmp2;
  let obj = require("useConjureHomeOwnProjects");
  const conjureProjectActivityTimes =
    require("useConjureProjectGroups").useConjureProjectActivityTimes(conjureProjectsByActivity);
  let obj2 = require("useConjureProjectGroups");
  items = [conjureProjectsByActivity];
  const stateFromStoresArray = require("initialize").useStateFromStoresArray(
    require("conjureRailActivity").CONJURE_RAIL_ACTIVITY_STORES,
    () => conjureProjectsByActivity.map((id) => closure_1_0(dependencyMap[10]).readConjureProjectPriority(id.id)),
    items,
  );
  const obj3 = require("initialize");
  const items1 = [first, stateFromStoresArray1];
  const items2 = [conjureProjectsByActivity];
  stateFromStoresArray1 = require("initialize").useStateFromStoresArray(
    items1,
    () =>
      conjureProjectsByActivity.map((id) => {
        let isProjectDeletingResult = projectDeleting.isProjectDeleting(id.id);
        if (!isProjectDeletingResult) {
          isProjectDeletingResult = closure_1_0(dependencyMap[11]).isConjureProjectMuted(settings.settings, id.id);
          const obj = closure_1_0(dependencyMap[11]);
        }
        return isProjectDeletingResult;
      }),
    items2,
  );
  let obj4 = require("initialize");
  const items3 = [stateFromStoresArray2];
  stateFromStoresArray2 = require("initialize").useStateFromStoresArray(items3, () =>
    stateFromStoresArray2.getFlattenedGuildIds(),
  );
  const obj5 = require("initialize");
  const items4 = [stateFromStores];
  stateFromStores = require("initialize").useStateFromStores(items4, () => {
    const currentUser = stateFromStores.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const tmp8 = conjureProjectActivityTimes(stateFromStoresArray.useState(Date.now), 2);
  first = tmp8[0];
  closure_9 = tmp8[1];
  const items5 = [conjureProjectActivityTimes, first];
  const effect = stateFromStoresArray.useEffect(() => {
    let num = Infinity;
    const timestamp = Date.now();
    const iter = conjureProjectActivityTimes[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      if (nextResult > 0) {
        let sum = tmp4 + closure_9;
        let tmp10 = sum > first;
        if (tmp10) {
          tmp10 = tmp8 < num;
        }
        if (tmp10) {
          num = sum;
        }
      }
      continue;
    }
    if (Number.isFinite(num)) {
      const _setTimeout = setTimeout;
      const _Math = Math;
      const timeout = setTimeout(() => closure_1_9(Date.now()), Math.max(0, num - timestamp));
      return () => clearTimeout(closure_0);
    }
  }, items5);
  const items6 = [
    conjureProjectsByActivity,
    tmp2,
    conjureProjectActivityTimes,
    stateFromStoresArray,
    stateFromStoresArray1,
    stateFromStoresArray2,
    stateFromStores,
    arg0,
    first,
  ];
  return stateFromStoresArray.useMemo(() => {
    set = new Set(map1.map((id) => id.id));
    const map = new Map();
    map1 = new Map();
    const item = map.forEach((id, index) => {
      let num = conjureProjectActivityTimes[index];
      if (num == null) {
        num = 0;
      }
      const result = map1.set(id.id, num);
      let IDLE = stateFromStoresArray[index];
      if (IDLE == null) {
        IDLE = conjureHomeProjectOrder.ConjureProjectPriority.IDLE;
      }
      const result1 = map.set(id.id, IDLE);
      let tmp6 = true !== stateFromStoresArray1[index];
      if (tmp6) {
        tmp6 = num > 0;
      }
      if (tmp6) {
        tmp6 = first - num < c9;
      }
      if (tmp6) {
        set1.add(id.id);
      }
    });
    const set1 = new Set(new Set(map1.map((id) => id.id)));
    let result = closure_0(15127).filterConjureProjectsByName(map, set1);
    const map2 = new Map();
    const iter = result[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp6 = nextResult;
      let obj4 = closure_0(5554);
      let result1 = obj4.conjureServerProjectGuildId(nextResult);
      let tmp10 = result1;
      if (null != result1) {
        let num = map1.get(tmp6.id);
        if (num == null) {
          num = 0;
        }
        let tmp12 = num;
        let num2 = map2.get(tmp10);
        if (num2 == null) {
          num2 = 0;
        }
        if (num > num2) {
          let result2 = map2.set(tmp10, tmp12);
        }
      }
      continue;
    }
    const found = result.filter((id) => set1.has(id.id));
    const obj = {
      active: found.sort((id, id2) => {
        let IDLE = map.get(id.id);
        if (IDLE == null) {
          IDLE = conjureHomeProjectOrder.ConjureProjectPriority.IDLE;
        }
        let IDLE2 = map.get(id2.id);
        if (IDLE2 == null) {
          IDLE2 = conjureHomeProjectOrder.ConjureProjectPriority.IDLE;
        }
        return IDLE - IDLE2;
      }),
    };
    const obj2 = closure_0(15127);
    const merged = Object.assign(
      closure_0(15126).groupConjureProjects(
        result.filter((id) => !set1.has(id.id)),
        stateFromStoresArray2,
        stateFromStores,
        (id) => {
          let num = map1.get(id.id);
          if (num == null) {
            num = 0;
          }
          return num;
        },
        map2,
      ),
    );
    obj.hasProjects = map.length > 0;
    return obj;
  }, items6);
}
export const CONJURE_ACTIVE_RECENT_WINDOW_MS = 86400000;
