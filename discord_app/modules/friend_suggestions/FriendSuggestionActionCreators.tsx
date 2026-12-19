// discord_app/modules/friend_suggestions/FriendSuggestionActionCreators.tsx
import DispatcherDefault from "../../Dispatcher.tsx";
import HTTPUtils from "../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import UserStore from "../../stores/UserStore.tsx";

require = fn;
const Endpoints = fn(1071).Endpoints;
let c6 = 0;
const size = fn(2);
const result = size.fileFinishedImporting("modules/friend_suggestions/FriendSuggestionActionCreators.tsx");

export default {
  cacheSteamMatches(userId, accountId, matches) {
    return DispatcherDefault.dispatch({ type: "STEAM_FRIEND_MATCHES_SUCCESS", userId, accountId, matches });
  },
  fetch() {
    return (async () => {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp7 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: "+95" };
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
              closure_1 = tmp3;
              closure_0 = tmp5;
              closure_128_1 = undefined;
              closure_128_2 = undefined;
              sum = sum + 1;
              closure_128_0 = sum;
              currentUser = currentUser.getCurrentUser();
              let id;
              if (currentUser != null) {
                id = currentUser.id;
              }
              closure_128_1 = id;
              const obj5 = { type: "LOAD_FRIEND_SUGGESTIONS", requestId: sum };
              c4 = 1;
              c5 = 1;
              const obj6 = { value: DispatcherDefault.dispatch(obj5), done: false };
              return obj6;
            }
          } else if (1 === tmp8) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj8 = { value, done: true };
              return obj8;
            } else {
              c3 = 1;
              const HTTP = closure_129_0(closure_129_2[4]).HTTP;
              const obj9 = { url: closure_129_5.FRIEND_SUGGESTIONS, rejectWithError: true };
              c4 = 3;
              c5 = 1;
              const obj10 = { value: HTTP.get(obj9), done: false };
              return obj10;
            }
          } else if (2 === tmp8) {
            c3 = 0;
            if (closure_128_0 === closure_129_6) {
              const currentUser1 = closure_129_4.getCurrentUser();
              let id1;
              if (currentUser1 != null) {
                id1 = currentUser1.id;
              }
              if (id1 === closure_128_1) {
                const obj11 = { type: "LOAD_FRIEND_SUGGESTIONS_FAILURE", requestId: closure_128_0 };
                c4 = 5;
                c5 = 1;
                const obj12 = { value: closure_129_1(closure_129_2[3]).dispatch(obj11), done: false };
                return obj12;
              }
            }
            c5 = 3;
            return { value: "JSON", done: "+95" };
          } else if (3 === tmp8) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              const obj14 = { value, done: true };
              return obj14;
            } else {
              closure_128_2 = value;
              if (closure_128_0 === closure_129_6) {
                const currentUser2 = closure_129_4.getCurrentUser();
                let id2;
                if (currentUser2 != null) {
                  id2 = currentUser2.id;
                }
                if (id2 === closure_128_1) {
                  const obj15 = {
                    type: "LOAD_FRIEND_SUGGESTIONS_SUCCESS",
                    suggestions: closure_128_2.body,
                    requestId: closure_128_0,
                  };
                  c4 = 4;
                  c5 = 1;
                  const obj16 = { value: closure_129_1(closure_129_2[3]).dispatch(obj15), done: false };
                  return obj16;
                }
              }
              c3 = 0;
              c5 = 3;
              return { value: "JSON", done: "+95" };
            }
          } else {
            if (4 === tmp8) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                c5 = 3;
                const obj17 = { value, done: true };
                return obj17;
              } else {
                c3 = 0;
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
            return { value: "JSON", done: "+95" };
          }
        } catch (tmp38) {
          closure_2 = tmp38;
          if (tmp4 === c3) {
            c5 = tmp2;
            throw tmp38;
          } else {
            c4 = tmp;
          }
        }
      }
    })();
  },
  ignore(id) {
    const HTTP = HTTPUtils.HTTP;
    HTTP.del({ url: Endpoints.FRIEND_SUGGESTION(id), rejectWithError: true });
  },
};
