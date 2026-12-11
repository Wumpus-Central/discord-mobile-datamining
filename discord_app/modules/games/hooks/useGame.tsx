// discord_app/modules/games/hooks/useGame.tsx
import DurationsDefault from "../../../utils/Durations.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import GameStore from "../GameStore.tsx";

const require = fn;
const initialize = fn(504);
const obj2 = {
  getQueryId: fn(1071).QueryIds.GAME,
  failureStaleAfter: 15 * DurationsDefault.Seconds.SECOND,
  get(gameId) {
    if (null == gameId) {
      return null;
    } else if (GameStore.hasNoData(gameId)) {
      let NO_DATA = require("initialize").NO_DATA;
    } else {
      NO_DATA = GameStore.getGame(gameId);
      if (NO_DATA == null) {
        NO_DATA = null;
      }
    }
  },
  load: null,
  getIsLoading: null,
  getError: null,
};
let closure_2 = asyncGeneratorStep(async (arg0) => {
  if (c5 === 2) {
    c5 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c5 = 2;
      if (0 === c4) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_3 = tmp5;
          closure_2 = tmp2;
          closure_130_1 = undefined;
          closure_130_0 = closure_0;
          let flag = closure_1;
          if (closure_1 === undefined) {
            flag = false;
          }
          closure_130_1 = flag;
          c4 = 1;
          c5 = 1;
          return { value: "format", done: null };
        }
      } else {
        if (1 === tmp5) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else if (null != closure_130_0) {
            items = [closure_130_0];
            c4 = 2;
            c5 = 1;
            const obj6 = {
              value: closure_131_0(closure_131_1[6]).fetchGamesWithSupplementalData(items, closure_130_1),
              done: false,
            };
            return obj6;
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c5 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp16) {
      c5 = tmp;
      throw tmp16;
    }
  }
});
obj2.load = function load() {
  const self = this;
  const apply = closure_2.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
};
obj2.getIsLoading = function getIsLoading(arg0) {
  let isFetchingResult = null != arg0;
  if (isFetchingResult) {
    isFetchingResult = GameStore.isFetching(arg0);
  }
  return isFetchingResult;
};
obj2.getError = function getError(nextResult) {
  let error = null;
  if (null != nextResult) {
    error = null;
    if (GameStore.didFetchingFail(nextResult)) {
      const _Error = Error;
      error = new Error("Failed to fetch game data");
    }
  }
  return error;
};
const fetchStore = initialize.createFetchStore(GameStore, obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/games/hooks/useGame.tsx");

export const useGame = fetchStore;
export function useGames(memo) {
  items = [memo];
  const effect = noop.useEffect(() => {
    items = [
      ...closure_0.map((item) => {
        items = [item];
        return items;
      }),
    ];
    fetchStore.fetchMany.apply(items);
  }, items);
}
