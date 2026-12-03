// discord_app/modules/global_discovery/games/hooks/useGlobalDiscoveryTrendingGames.tsx
import initialize2 from "../../../../../discord_common/js/packages/flux/index.tsx";
import DurationsDefault from "../../../../utils/Durations.tsx";
import HTTPUtils from "../../../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import useVisibleTrendingGamesDefault from "useVisibleTrendingGames.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import UserStore from "../../../../stores/UserStore.tsx";
import GlobalDiscoveryGamesStore from "../GlobalDiscoveryGamesStore.tsx";

require = fn;
const Endpoints = fn(1071).Endpoints;
const initialize = fn(504);
let obj2 = {
  getQueryId(arg0) {
    let combined = null;
    if (null != arg0) {
      const _HermesInternal = HermesInternal;
      combined = "global-discovery-games-trending:" + arg0;
    }
    return combined;
  },
  staleAfter: 6 * DurationsDefault.Seconds.HOUR,
  failureStaleAfter: 5 * DurationsDefault.Seconds.MINUTE,
  get() {
    return GlobalDiscoveryGamesStore.getTrendingGames();
  },
  load: null,
};
let closure_3 = asyncGeneratorStep(async (arg0) => {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_2 = tmp2;
          closure_1 = tmp5;
          closure_129_0 = closure_0;
          closure_129_1 = undefined;
          const HTTP = HTTPUtils.HTTP;
          const obj4 = { url: Endpoints.GAMES_TRENDING, rejectWithError: true };
          c3 = 1;
          c4 = 1;
          const obj5 = { value: HTTP.get(obj4), done: false };
          return obj5;
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj6 = { value, done: true };
        return obj6;
      } else {
        closure_129_1 = value;
        const currentUser = closure_130_4.getCurrentUser();
        let id;
        if (currentUser != null) {
          id = currentUser.id;
        }
        if (id === closure_129_0) {
          const obj7 = { type: "GLOBAL_DISCOVERY_GAMES_TRENDING_FETCH_SUCCESS", data: closure_129_1.body };
          closure_130_1(closure_130_2[7]).dispatch(obj7);
          const obj = closure_130_1(closure_130_2[7]);
        }
        c4 = 3;
        return { value: "JSON", done: null };
      }
    } catch (tmp18) {
      c4 = tmp;
      throw tmp18;
    }
  }
});
obj2.load = function load() {
  const self = this;
  const apply = closure_3.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
};
let closure_7 = initialize.createFetchStore(GlobalDiscoveryGamesStore, obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/global_discovery/games/hooks/useGlobalDiscoveryTrendingGames.tsx");

export default function useGlobalDiscoveryTrendingGames() {
  items = [UserStore];
  const tmp = closure_7(
    initialize2.useStateFromStores(items, () => {
      currentUser = currentUser.getCurrentUser();
      let id;
      if (currentUser != null) {
        id = currentUser.id;
      }
      return id;
    }),
  );
  let tmp3 = null == tmp.data;
  if (tmp3) {
    tmp3 = tmp.isLoading || null == tmp.error;
    const tmp4 = tmp.isLoading || null == tmp.error;
  }
  const tmp2 = useVisibleTrendingGamesDefault(tmp.data);
  return { data: tmp.data, error: tmp.error, loading: tmp3, rows: useVisibleTrendingGamesDefault(tmp.data) };
}
