// discord_app/modules/quests/native/QuestJoinServer/useQuestJoinServer.tsx
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestJoinServer/useQuestJoinServer.tsx");

export function useQuestJoinServer(quest) {
  const tmp = _slicedToArray(noop.useState("idle"), 2);
  closure_1 = tmp[1];
  asyncGeneratorStep = noop.useRef(null);
  const userStatus = quest.userStatus;
  let claimedAt;
  if (userStatus != null) {
    claimedAt = userStatus.claimedAt;
  }
  const userStatus2 = quest.userStatus;
  let completedAt;
  if (userStatus2 != null) {
    completedAt = userStatus2.completedAt;
  }
  const obj2 = { checkState: tmp[0], checkStatus: null, claimed: null != claimedAt, complete: null != completedAt };
  items = [quest.id];
  obj2.checkStatus = noop.useCallback(
    asyncGeneratorStep(async () => {
      if (c5 === 2) {
        c5 = 3;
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
              quest = tmp8;
              closure_128_0 = undefined;
              closure_128_1 = undefined;
              if (null == tmp60.current) {
                const _Symbol = Symbol;
                const SymbolResult = Symbol();
                closure_128_0 = SymbolResult;
                tmp60.current = SymbolResult;
                tmp4("checking");
                c3 = 2;
                c4 = 3;
                c5 = 1;
                const obj5 = { value: quest(tmp4[3]).checkInPlatformQuest(quest.id), done: false };
                return obj5;
              } else {
                c5 = 3;
              }
            }
          } else if (1 !== tmp8) {
            if (2 === tmp8) {
              c3 = 1;
              closure_128_2 = tmp60;
              if (closure_129_2.current === closure_128_0) {
                const _Error = Error;
                let str2 = "failed";
                if (closure_128_2 instanceof Error) {
                  str2 = "failed";
                  if ("status" in closure_128_2) {
                    str2 = "failed";
                    if (429 === closure_128_2.status) {
                      str2 = "rateLimited";
                    }
                  }
                }
                closure_129_1(str2);
              }
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              if (closure_129_2.current === closure_128_0) {
                closure_129_2.current = null;
              }
              c5 = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              closure_128_1 = value;
              if (closure_129_2.current === closure_128_0) {
                let str = "notJoined";
                if (null != closure_128_1.completedAt) {
                  str = "idle";
                }
                closure_129_1(str);
              }
              c3 = 1;
            }
            c3 = 0;
            if (closure_129_2.current === closure_128_0) {
              closure_129_2.current = null;
            }
          }
          c3 = 0;
          if (closure_129_2.current === closure_128_0) {
            closure_129_2.current = null;
          }
          throw tmp60;
        } catch (tmp60) {
          if (tmp5 === c3) {
            c5 = tmp3;
            throw tmp60;
          } else if (tmp2 === tmp62) {
            c4 = tmp2;
          } else {
            c4 = tmp;
          }
        }
      }
    }),
    items,
  );
  return obj2;
}
