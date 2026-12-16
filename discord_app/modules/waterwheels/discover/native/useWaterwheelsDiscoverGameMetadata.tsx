// discord_app/modules/waterwheels/discover/native/useWaterwheelsDiscoverGameMetadata.tsx
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import GameStore from "../../../games/GameStore.tsx";

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/waterwheels/discover/native/useWaterwheelsDiscoverGameMetadata.tsx");

export default function useWaterwheelsDiscoverGameMetadata(arg0, arg1) {
  dependencyMap = arg1;
  items = [arg1];
  const memo = noop.useMemo(() => {
    set = new Set();
    const iter = dependencyMap[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      if ("game_card" === nextResult.card.layout.type) {
        let addResult = set.add(tmp3.card.layout.card.gameId);
        if (null != tmp3.card.layout.attribution) {
          let addResult1 = set.add(tmp3.card.layout.attribution.gameId);
        }
      }
      continue;
    }
    items = [...set];
    return items;
  }, items);
  const items1 = [arg0, memo];
  const json = JSON.stringify(items1);
  let tmp2 = _slicedToArray(noop.useState(null), 2);
  closure_2 = tmp2[1];
  const items2 = [json];
  const effect = noop.useEffect(() => {
    closure_3 = async function _load() {
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp7 === 3) {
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
          c4 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_0 = tmp4;
              c3 = 2;
              c1 = 3;
              c4 = 1;
              const obj5 = { value: found(abortController[4]).fetchGamesWithSupplementalData(found), done: false };
              return obj5;
            }
          } else if (1 === tmp8) {
            c3 = 0;
            const _clearTimeout3 = clearTimeout;
            clearTimeout(closure_128_2);
            if (!closure_128_1.signal.aborted) {
              tmp38(c1);
            }
            throw tmp38;
          } else {
            if (2 === tmp8) {
              c3 = 1;
            } else if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              const _clearTimeout = clearTimeout;
              clearTimeout(closure_128_2);
              if (!closure_128_1.signal.aborted) {
                tmp38(c1);
              }
              c4 = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              c3 = 1;
            }
            c3 = 0;
            const _clearTimeout2 = clearTimeout;
            clearTimeout(closure_128_2);
            if (!closure_128_1.signal.aborted) {
              tmp38(c1);
            }
            c4 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp38) {
          if (tmp5 === c3) {
            c4 = tmp3;
            throw tmp38;
          } else if (tmp2 === tmp40) {
            c1 = tmp2;
          } else {
            c1 = tmp;
          }
        }
      }
    };
    const tmp2 = _slicedToArray(JSON.parse(abortController), 2);
    if (null != tmp2[0]) {
      const found = arr.filter((item) => null == game.getGame(item));
      if (0 !== found.length) {
        const _AbortController = AbortController;
        abortController = new AbortController();
        const _setTimeout = setTimeout;
        const timeout = setTimeout(() => closure_2(abortController), 5000);
        (function load() {
          const self = this;
          const apply = closure_3.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        })();
        return () => {
          clearTimeout(closure_2);
          abortController.abort();
        };
      } else {
        timeout(abortController);
      }
    }
  }, items2);
  return null == arg0 || memo.every((item) => null != game.getGame(item)) || tmp2[0] === json;
}
