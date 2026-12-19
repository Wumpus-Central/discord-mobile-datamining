// === Module 12164: UserProfileEmbedFrameFetches ===

// Module 12164 (UserProfileEmbedFrameFetches)
import CollectiblesActionCreators from "CollectiblesActionCreators" /* 8421 */;
import getUserProfileEmbedProfileFrame from "getUserProfileEmbedProfileFrame" /* 12162 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;
import CollectiblesCategoryStore from "CollectiblesCategoryStore" /* 8422 */;

require = fn;
let closure_4 = async function _fetchUnloadedFrame(arg0) {
  if (c1 === 2) {
    c1 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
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
      c1 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c1 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          let result = null != getUserProfileEmbedProfileFrame.getUserProfileEmbedProfileFrame(closure_0);
          if (!result) {
            result = productFetchBackedOff.isProductFetchBackedOff(closure_0);
          }
          if (!result) {
            c2 = 1;
            c1 = 1;
            const obj4 = { value: CollectiblesActionCreators.maybeFetchCollectiblesProduct(closure_0), done: false };
            return obj4;
          }
        }
      } else if (arg0 === 1) {
        c1 = 3;
        throw value;
      } else if (arg0 === 2) {
        c1 = 3;
        const obj = { value, done: true };
        return obj;
      }
      c1 = 3;
      return { value: "JSON", done: "+95" };
    } catch (tmp7) {
      c1 = tmp;
      throw tmp7;
    }
  }
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileEmbedFrameFetches.tsx");
class UserProfileEmbedFrameFetches {
  constructor() {
    merged = Object.assign({ queuedSkuIds: null, wantedSkuIds: null, controller: null });
    set = new Set();
    merged[0] = set;
    set1 = new Set();
    merged[1] = set1;
    abortController = new AbortController();
    merged[2] = abortController;
    return merged;
  }
}
const prototype = UserProfileEmbedFrameFetches.prototype;
prototype["queue"] = function queue(items) {
  const self = this;
  this.wantedSkuIds = new Set(items);
  const iter = items[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    let queuedSkuIds = self.queuedSkuIds;
    if (!queuedSkuIds.has(nextResult)) {
      let queuedSkuIds2 = self.queuedSkuIds;
      let addResult = queuedSkuIds2.add(tmp3);
      let inTurn = self.fetchInTurn(tmp3);
    }
    continue;
  }
};
prototype["cancel"] = function cancel() {
  const controller = this.controller;
  controller.abort();
};
prototype["fetchInTurn"] = function fetchInTurn(arg0) {
  closure_0 = arg0;
  let self = this;
  return (async () => {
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
        return { value: "JSON", done: "+95" };
      }
    } else {
      try {
        c4 = 2;
        if (0 === _self) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            c3 = 2;
            _self = 3;
            c4 = 1;
            const obj5 = {
              value: tmp4(_self[2]).queueProfileFrameFetch(() => {
                        wantedSkuIds = wantedSkuIds.wantedSkuIds;
                        if (wantedSkuIds.has(closure_1_0)) {
                          let resolved = (function fetchUnloadedFrame() {
                            const self = this;
                            const apply = closure_1_4.apply;
                            if (typeof apply === "unknown") {
                              let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                            } else {
                              applyArgumentsResult = apply(self, arguments);
                            }
                            return applyArgumentsResult;
                          })(closure_1_0);
                        } else {
                          resolved = Promise.resolve();
                        }
                        return resolved;
                      }, self.controller.signal),
              done: false
            };
            return obj5;
          }
        } else if (1 === tmp8) {
          c3 = 0;
          const queuedSkuIds3 = closure_128_1.queuedSkuIds;
          queuedSkuIds3.delete(closure_128_0);
          throw closure_2;
        } else {
          if (2 === tmp8) {
            c3 = 1;
            c3 = 0;
            const queuedSkuIds2 = closure_128_1.queuedSkuIds;
            queuedSkuIds2.delete(closure_128_0);
            c4 = 3;
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 !== 2) {
            c3 = 1;
          }
          c3 = 0;
          const queuedSkuIds = closure_128_1.queuedSkuIds;
          queuedSkuIds.delete(closure_128_0);
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        }
      } catch (tmp26) {
        closure_2 = tmp26;
        if (tmp5 === c3) {
          c4 = tmp3;
          throw tmp26;
        } else if (tmp2 === tmp28) {
          _self = tmp2;
        } else {
          _self = tmp;
        }
      }
    }
  })();
};

export default UserProfileEmbedFrameFetches;