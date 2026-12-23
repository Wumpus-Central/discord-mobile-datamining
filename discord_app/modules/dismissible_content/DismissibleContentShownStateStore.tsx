// discord_app/modules/dismissible_content/DismissibleContentShownStateStore.tsx
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import BackoffDefault from "../../../discord_common/js/packages/backoff/Backoff.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import isActionRequiredDefault from "../core/isActionRequired.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import LoginRequiredActionStore from "../auth/LoginRequiredActionStore.tsx";
import UserRequiredActionStore from "../../stores/UserRequiredActionStore.tsx";
import DismissibleContentFrameworkStore from "DismissibleContentFrameworkStore.tsx";

function withContent(currentlyShown, content) {
  let tmp = found;
  if (found === undefined) {
    tmp = null;
  }
  if (null == content) {
    return currentlyShown;
  } else {
    currentlyShown = currentlyShown.currentlyShown;
    currentlyShown.add(content.content);
    const recentlyShown = currentlyShown.recentlyShown;
    found = recentlyShown.filter((item) => item !== content.content);
    found.unshift(content.content);
    found.splice(5);
    currentlyShown.recentlyShown = found;
    if (null != content.groupName) {
      const currentlyShownGroup = currentlyShown.currentlyShownGroup;
      currentlyShownGroup.add(content.groupName);
    }
    if (!obj.bypassesFatigue(content.content)) {
      currentlyShown.shownFatigableCandidate = content;
      const prevFatigableCandidate = currentlyShown.prevFatigableCandidate;
      content = undefined;
      if (prevFatigableCandidate != null) {
        content = prevFatigableCandidate.content;
      }
      if (content !== content.content) {
        currentlyShown.prevFatigableCandidate = content;
        const _Date = Date;
        const date = new Date();
        currentlyShown.lastWinnerTime = date.getTime();
      }
    }
    const onAdded = content.onAdded;
    if (onAdded != null) {
      onAdded(tmp);
    }
    return currentlyShown;
  }
}
let closure_17 = async function _arbitrateCandidates(arg0) {
  closure_0 = arg0;
  c3 = 0;
  c5 = 0;
  c4 = 0;
  return (async (arg0, value) => {
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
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
        c5 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_2 = tmp4;
            closure_130_0 = context;
            closure_130_1 = undefined;
            closure_130_2 = undefined;
            closure_130_3 = undefined;
            closure_130_4 = undefined;
            let found = closure_0.filter(closure_2_0(dependencyMap[9]).isServerArbitrated);
            closure_130_1 = found;
            const tmp32 = (function addWeightsToClientCandidates(arr) {
              return arr.map((content) => ({ content, weight: 1 }));
            })(closure_0.filter((item) => !closure_1_0(closure_1_2[9]).isServerArbitrated(item)));
            closure_130_2 = tmp32;
            if (0 === found.length) {
              const obj4 = { context, candidates: tmp32, outcome: "client-only" };
              c5 = 3;
              const obj5 = { value: obj4, done: true };
              return obj5;
            } else if (pending.pending) {
              const obj6 = { context, candidates: tmp32, outcome: "server-backoff" };
              c5 = 3;
              const obj7 = { value: obj6, done: true };
              return obj7;
            } else {
              c4 = 1;
              const HTTP = closure_2_0(dependencyMap[10]).HTTP;
              const request = { url: constants.DISMISSIBLE_CONTENT_ARBITRATE, body: null, oldFormErrors: true, rejectWithError: true };
              const obj8 = { candidates: found.map((content) => ({ content })) };
              request.body = obj8;
              c3 = 2;
              c5 = 1;
              const obj9 = { value: HTTP.post(request), done: false };
              return obj9;
            }
          }
        } else if (1 === tmp7) {
          c4 = 0;
          const obj10 = { context: closure_130_0, candidates: closure_130_2, outcome: "server-failure" };
          c5 = 3;
          const obj11 = { value: obj10, done: true };
          return obj11;
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c5 = 3;
          const obj12 = { value, done: true };
          return obj12;
        } else {
          closure_130_3 = value;
          const candidates = closure_130_3.body.candidates;
          (function validateArbitrationResponseCandidates(arg0, candidates) {
            closure_0 = arg0;
            const mapped = candidates.map((content) => content.content);
            const found = mapped.filter((item, index) => mapped.indexOf(item) !== index);
            if (found.length > 0) {
              const _Error2 = Error;
              const _HermesInternal2 = HermesInternal;
              const error = new Error("Duplicate content in dismissible content arbitration response: " + found.join(", "));
              throw error;
            } else {
              const found1 = mapped.filter((item) => !closure_0.includes(item));
              if (found1.length > 0) {
                const _Error = Error;
                const _HermesInternal = HermesInternal;
                const error1 = new Error("Unexpected content in dismissible content arbitration response: " + found1.join(", "));
                throw error1;
              } else {
                return candidates;
              }
            }
          })(closure_130_1, candidates);
          closure_130_4 = candidates;
          const obj13 = { context: closure_130_0, candidates: null, outcome: "server-success" };
          items = [];
          HermesBuiltin.arraySpread(closure_130_4, HermesBuiltin.arraySpread(closure_130_2, 0));
          obj13.candidates = items;
          c4 = 0;
          c5 = 3;
          const obj = { value: obj13, done: true };
          return obj;
        }
      } catch (tmp12) {
        if (tmp3 === c4) {
          c5 = tmp2;
          throw tmp12;
        } else {
          c3 = tmp;
        }
      }
    }
  })();
};
function withUpdateWinner(candidates, content) {
  if (0 !== candidates.candidates.size) {
    items = [];
    HermesBuiltin.arraySpread(candidates.currentlyShown, 0);
    if (!items.some(closure_0(5238).isExclusiveBypassFatigue)) {
      const _Date = Date;
      const date = new Date();
      let hasItem = null != candidates.prevFatigableCandidate;
      const diff = date.getTime() - candidates.lastWinnerTime;
      if (hasItem) {
        candidates = candidates.candidates;
        hasItem = candidates.has(candidates.prevFatigableCandidate.content);
      }
      if (hasItem) {
        hasItem = null == candidates.shownFatigableCandidate;
      }
      if (hasItem) {
        if (!tmp9) {
          const obj = { state: null, arbitration: null };
          if (batchInvocationManager.isInvoking()) {
            obj.state = candidates;
            if (null != content) {
              const obj2 = { type: "request", candidates: null };
              const items1 = [content];
              obj2.candidates = items1;
              let obj3 = obj2;
            } else {
              obj3 = { type: "unchanged" };
            }
            obj.arbitration = obj3;
          } else {
            value = undefined;
            if (null != candidates.prevFatigableCandidate) {
              const candidates2 = candidates.candidates;
              value = candidates2.get(candidates.prevFatigableCandidate.content);
            }
            const candidates3 = candidates.candidates;
            const items2 = [];
            HermesBuiltin.arraySpread(candidates3.keys(), 0);
            const shownFatigableCandidate = candidates.shownFatigableCandidate;
            const found = items2.filter((item) => {
              content = undefined;
              if (content != null) {
                content = content.content;
              }
              return item !== content;
            });
            if (null != shownFatigableCandidate) {
              if (null != shownFatigableCandidate.content) {
                const currentlyShown = candidates.currentlyShown;
                currentlyShown.delete(shownFatigableCandidate.content);
              }
              if (null != shownFatigableCandidate.groupName) {
                const currentlyShownGroup = candidates.currentlyShownGroup;
                currentlyShownGroup.delete(shownFatigableCandidate.groupName);
              }
              const shownFatigableCandidate2 = candidates.shownFatigableCandidate;
              content = undefined;
              if (shownFatigableCandidate2 != null) {
                content = shownFatigableCandidate2.content;
              }
              if (content === shownFatigableCandidate.content) {
                candidates.shownFatigableCandidate = null;
              }
            }
            withContent(candidates, value, found);
            obj.state = candidates;
            obj.arbitration = { type: "settled" };
            return obj;
          }
        }
      }
      if (null != candidates.shownFatigableCandidate) {
        if (!tmp9) {
          const obj4 = { state: candidates, arbitration: { type: "settled" } };
        }
      }
      if (!batchInvocationManager.isPending()) {
        let flag = false;
        if (!DismissibleContentFrameworkStore.upsellBackoffOverridden) {
          const _Date2 = Date;
          let tmp29 = null == candidates.shownFatigableCandidate;
          if (tmp29) {
            tmp29 = tmp28 - candidates.lastWinnerTime < 3600000;
          }
          flag = tmp29;
          const date1 = new Date();
        }
        const obj5 = { state: candidates, arbitration: null };
        if (flag) {
          obj5.arbitration = { type: "unchanged" };
        } else {
          const obj6 = { type: "request", candidates: null };
          const candidates4 = candidates.candidates;
          const items3 = [];
          HermesBuiltin.arraySpread(candidates4.keys(), 0);
          obj6.candidates = items3;
          obj5.arbitration = obj6;
        }
      }
      const obj7 = { state: candidates, arbitration: null };
      if (null != content) {
        const obj8 = { type: "request", candidates: null };
        const items4 = [content];
        obj8.candidates = items4;
        let obj9 = obj8;
      } else {
        obj9 = { type: "unchanged" };
      }
      obj7.arbitration = obj9;
    }
  }
  return { state: candidates, arbitration: { type: "settled" } };
}
function applyWinnerUpdateResult(c2) {
  let flag = c3;
  if (c3 === undefined) {
    flag = false;
  }
  if ("settled" === dependencyMap.arbitration.type) {
    closure_12 = {};
    c13 = null;
    closure_11.succeed();
    batchInvocationManager.reset();
  } else if (flag) {
    closure_11.succeed();
  }
  if ("request" === dependencyMap.arbitration.type) {
    const isPendingResult = batchInvocationManager.isPending();
    let tmp8 = !isPendingResult;
    if (!isPendingResult) {
      tmp8 = !batchInvocationManager.isInvoking();
    }
    if (tmp8) {
      tmp8 = closure_11.fails >= 3;
    }
    if (tmp8) {
      closure_11.succeed();
    }
    if (closure_12 === closure_12) {
      if (!batchInvocationManager.isPending()) {
        const obj = { epoch: tmp13, source: "candidate" };
        c13 = obj;
      }
      batchInvocationManager.queue(tmp12).catch(refs);
      const queueResult = batchInvocationManager.queue(tmp12);
    }
  }
}
function invalidateArbitration() {
  closure_12 = {};
  c13 = null;
  closure_11.succeed();
  batchInvocationManager.reset();
}
function isInCooldown() {
  state = closure_14.getState();
  let flag = false;
  if (!DismissibleContentFrameworkStore.upsellBackoffOverridden) {
    const _Date = Date;
    let tmp9 = null == state.shownFatigableCandidate;
    if (tmp9) {
      tmp9 = tmp7 - state.lastWinnerTime < 3600000;
    }
    flag = tmp9;
    const date = new Date();
  }
  return flag;
}
let closure_8 = fn(5245).DismissibleContentGroupName;
const Constants = fn(1071);
({ Endpoints: closure_9, NOOP: closure_10 } = Constants);
let closure_11 = new BackoffDefault(1000, 60000);
let closure_12 = {};
let c13 = null;
const identity = fn(1261);
let closure_14 = identity.createWithEqualityFn(function initState() {
  const obj = { candidates: new Map(), deferredExclusiveCandidates: null, shownFatigableCandidate: null, prevFatigableCandidate: null, recentlyShown: null, currentlyShown: null, currentlyShownGroup: null, lastWinnerTime: 0, postConnectionOpen: false };
  const map = new Map();
  obj.deferredExclusiveCandidates = new Map();
  obj.recentlyShown = [];
  const map1 = new Map();
  obj.currentlyShown = new Set();
  set = new Set();
  obj.currentlyShownGroup = new Set();
  return obj;
});
let closure_15 = false;
let closure_0 = asyncGeneratorStep(async (arg0) => {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      let obj2 = { value, done: true };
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
          closure_1 = tmp2;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          c13 = null;
          if (null != c13) {
            if (tmp38.epoch === closure_1_12) {
              if ("retry" === tmp38.source) {
                if (isInCooldown()) {
                  closure_1_11.succeed();
                }
              }
              c3 = 1;
              c4 = 1;
              const obj4 = {
                value: (function arbitrateCandidates() {
                              const self = this;
                              const apply = closure_1_17.apply;
                              if (typeof apply === "unknown") {
                                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                              } else {
                                applyArgumentsResult = apply(self, arguments);
                              }
                              return applyArgumentsResult;
                            })(tmp37, tmp38),
                done: false
              };
              return obj4;
            }
          }
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj5 = { value, done: true };
        return obj5;
      } else {
        closure_129_0 = value;
        if (closure_129_0.context.epoch === closure_1_12) {
          if ("retry" !== closure_129_0.context.source) {
            (function applyArbitrateCandidatesResult(outcome) {
              let tmp = "client-only" !== outcome.outcome;
              if (tmp) {
                tmp = "server-success" !== outcome.outcome;
              }
              if (!tmp) {
                closure_11.succeed();
              }
              if ("server-failure" === outcome.outcome) {
                state = state.getState();
                let flag = false;
                if (!closure_7.upsellBackoffOverridden) {
                  const _Date = Date;
                  let tmp11 = null == state.shownFatigableCandidate;
                  if (tmp11) {
                    tmp11 = tmp9 - state.lastWinnerTime < 3600000;
                  }
                  flag = tmp11;
                  const date = new Date();
                }
                if (flag) {
                  closure_11.succeed();
                } else if (closure_11.fails >= 3) {
                  closure_11.cancel();
                } else {
                  closure_11.fail(() => {
                    const candidates = state.getState().candidates;
                    items = [...candidates.keys()];
                    let epoch = outcome.context.epoch;
                    if (epoch === undefined) {
                      epoch = closure_2_12;
                    }
                    if (epoch === closure_2_12) {
                      if (!pending.isPending()) {
                        { epoch: null, source: "retry" }.epoch = epoch;
                        obj2 = { epoch: null, source: "retry" };
                      }
                      pending.queue(items).catch(closure_2_10);
                      const queueResult = pending.queue(items);
                    }
                  });
                }
              }
            })(closure_129_0);
            closure_129_1 = false;
            closure_0(tmp5[12]).batchUpdates(() => {
              state.setState((candidates) => {
                const obj = {};
                const merged = Object.assign(candidates);
                obj.candidates = new Map(candidates.candidates);
                const map = new Map(candidates.candidates);
                obj.deferredExclusiveCandidates = new Map(candidates.deferredExclusiveCandidates);
                const map1 = new Map(candidates.deferredExclusiveCandidates);
                obj.currentlyShown = new Set(candidates.currentlyShown);
                set = new Set(candidates.currentlyShown);
                obj.currentlyShownGroup = new Set(candidates.currentlyShownGroup);
                items = [...obj.currentlyShown];
                if (items.some(closure_2_0(dependencyMap[9]).isExclusiveBypassFatigue)) {
                  return obj;
                } else {
                  const tmp9 = (function nextFatigableContent(prevFatigableCandidate, candidates) {
                    const found = candidates.filter((content) => {
                      candidates = prevFatigableCandidate.candidates;
                      let hasItem = candidates.has(content.content);
                      if (hasItem) {
                        hasItem = content.weight > 0;
                      }
                      return hasItem;
                    });
                    let hasItem = null !== prevFatigableCandidate.prevFatigableCandidate;
                    if (hasItem) {
                      candidates = prevFatigableCandidate.candidates;
                      hasItem = candidates.has(prevFatigableCandidate.prevFatigableCandidate.content);
                    }
                    if (hasItem) {
                      hasItem = found.length > 1;
                    }
                    let found1 = found;
                    if (hasItem) {
                      found1 = found.filter((content) => {
                        prevFatigableCandidate = prevFatigableCandidate.prevFatigableCandidate;
                        content = undefined;
                        if (prevFatigableCandidate != null) {
                          content = prevFatigableCandidate.content;
                        }
                        return content.content !== content;
                      });
                    }
                    const reduced = found1.reduce((acc, weight) => acc + weight.weight, 0);
                    if (Number.isFinite(reduced)) {
                      if (reduced > 0) {
                        const _Math = Math;
                        let result = Math.random() * reduced;
                        for (const item10035 of found1) {
                          let diff = result - item10035.weight;
                          result = diff;
                          if (diff < 0) {
                            let candidates2 = arg0.candidates;
                            value = candidates2.get(item10035.content);
                            obj.return();
                            return value;
                          }
                        }
                      }
                    }
                  })(obj, candidates.candidates);
                  if (!closure_2_11.pending) {
                    closure_1 = null != tmp9;
                    let content = tmp9;
                    candidates = obj.candidates;
                    const items1 = [];
                    HermesBuiltin.arraySpread(candidates.keys(), 0);
                    const shownFatigableCandidate = obj.shownFatigableCandidate;
                    let found = items1.filter((item) => {
                      content = undefined;
                      if (content != null) {
                        content = content.content;
                      }
                      return item !== content;
                    });
                    if (null != shownFatigableCandidate) {
                      if (null != shownFatigableCandidate.content) {
                        const currentlyShown = obj.currentlyShown;
                        currentlyShown.delete(shownFatigableCandidate.content);
                      }
                      if (null != shownFatigableCandidate.groupName) {
                        const currentlyShownGroup = obj.currentlyShownGroup;
                        currentlyShownGroup.delete(shownFatigableCandidate.groupName);
                      }
                      const shownFatigableCandidate2 = obj.shownFatigableCandidate;
                      content = undefined;
                      if (shownFatigableCandidate2 != null) {
                        content = shownFatigableCandidate2.content;
                      }
                      if (content === shownFatigableCandidate.content) {
                        obj.shownFatigableCandidate = null;
                      }
                    }
                    closure_2_16(obj, tmp9, found);
                    const deferredExclusiveCandidates = obj.deferredExclusiveCandidates;
                    const first = closure_2_4(deferredExclusiveCandidates.values(), 1)[0];
                    if (null != first) {
                      const shownFatigableCandidate3 = obj.shownFatigableCandidate;
                      let someResult = null != shownFatigableCandidate3;
                      if (someResult) {
                        someResult = shownFatigableCandidate3.groupName !== constants.NOTICE_BAR;
                      }
                      if (!someResult) {
                        const items2 = [];
                        HermesBuiltin.arraySpread(obj.currentlyShown, 0);
                        someResult = items2.some(closure_2_0(dependencyMap[9]).isExclusiveBypassFatigue);
                      }
                      if (!someResult) {
                        const deferredExclusiveCandidates2 = obj.deferredExclusiveCandidates;
                        deferredExclusiveCandidates2.delete(first.content);
                        closure_2_16(obj, first);
                      }
                    }
                  }
                  return obj;
                }
                const set1 = new Set(candidates.currentlyShownGroup);
              });
            });
            if (closure_129_1) {
              invalidateArbitration();
            }
            let obj = closure_0(tmp5[12]);
          }
          closure_1_11.succeed();
        }
      }
      c4 = 3;
    } catch (tmp26) {
      c4 = tmp;
      throw tmp26;
    }
  }
});
const batchInvocationManager = new fn(5246).BatchInvocationManager(function() {
  const self = this;
  const apply = closure_0.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}, { delay: 250, maxConcurrentInvocations: 1 });
const Store = initializeDefault.Store;
class DismissibleContentShownStateStore extends Store {
}
const prototype = DismissibleContentShownStateStore.prototype;
prototype["initialize"] = function initialize() {
  const self = this;
  this.waitFor(DismissibleContentFrameworkStore, LoginRequiredActionStore, UserRequiredActionStore);
  items = [LoginRequiredActionStore, UserRequiredActionStore];
  this.syncWith(items, () => self.setHasRequiredAction());
};
prototype["setHasRequiredAction"] = function setHasRequiredAction() {
  closure_15 = isActionRequiredDefault(LoginRequiredActionStore, UserRequiredActionStore);
};
DismissibleContentShownStateStore.displayName = "DismissibleContentShownStateStore";
const dismissibleContentShownStateStore = new DismissibleContentShownStateStore(DispatcherDefault, {
  CONNECTION_OPEN() {
    closure_0(1266).batchUpdates(() => {
      state.setState(() => {
        const obj = { candidates: new Map(), deferredExclusiveCandidates: null, shownFatigableCandidate: null, prevFatigableCandidate: null, recentlyShown: null, currentlyShown: null, currentlyShownGroup: null, lastWinnerTime: 0, postConnectionOpen: false };
        const map = new Map();
        obj.deferredExclusiveCandidates = new Map();
        obj.recentlyShown = [];
        const map1 = new Map();
        obj.currentlyShown = new Set();
        set = new Set();
        obj.currentlyShownGroup = new Set();
        obj.postConnectionOpen = true;
        return obj;
      });
    });
    closure_12 = {};
    c13 = null;
    closure_11.succeed();
    batchInvocationManager.reset();
  },
  LOGOUT() {
    closure_0(1266).batchUpdates(() => {
      state.setState(() => {
        const obj = { candidates: new Map(), deferredExclusiveCandidates: null, shownFatigableCandidate: null, prevFatigableCandidate: null, recentlyShown: null, currentlyShown: null, currentlyShownGroup: null, lastWinnerTime: 0, postConnectionOpen: false };
        const map = new Map();
        obj.deferredExclusiveCandidates = new Map();
        obj.recentlyShown = [];
        const map1 = new Map();
        obj.currentlyShown = new Set();
        set = new Set();
        obj.currentlyShownGroup = new Set();
        obj.postConnectionOpen = true;
        return obj;
      });
    });
    closure_12 = {};
    c13 = null;
    closure_11.succeed();
    batchInvocationManager.reset();
  }
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/dismissible_content/DismissibleContentShownStateStore.tsx");

export default function useDismissibleContentShownStateStore(arg0, arg1) {
  return closure_14(arg0, arg1);
};
export { isInCooldown };
export function isStateInCooldown(shownFatigableCandidate) {
  if (DismissibleContentFrameworkStore.upsellBackoffOverridden) {
    return false;
  } else {
    const _Date = Date;
    let tmp9 = null == shownFatigableCandidate.shownFatigableCandidate;
    if (tmp9) {
      tmp9 = tmp7 - shownFatigableCandidate.lastWinnerTime < 3600000;
    }
    return tmp9;
  }
}
export function addCandidateContent(content) {
  closure_0 = content;
  closure_1 = closure_0(5238).bypassesFatigue(content.content);
  dependencyMap = null;
  let obj = closure_0(5238);
  closure_0(1266).batchUpdates(() => {
    state.setState((candidates) => {
      const obj = {};
      const merged = Object.assign(candidates);
      obj.candidates = new Map(candidates.candidates);
      const map = new Map(candidates.candidates);
      obj.deferredExclusiveCandidates = new Map(candidates.deferredExclusiveCandidates);
      const map1 = new Map(candidates.deferredExclusiveCandidates);
      obj.currentlyShown = new Set(candidates.currentlyShown);
      set = new Set(candidates.currentlyShown);
      obj.currentlyShownGroup = new Set(candidates.currentlyShownGroup);
      if (closure_2_15) {
        return obj;
      } else if (closure_1_1) {
        if (obj2.isExclusiveBypassFatigue(content.content)) {
          const shownFatigableCandidate = obj.shownFatigableCandidate;
          let someResult = null != shownFatigableCandidate;
          if (someResult) {
            someResult = shownFatigableCandidate.groupName !== constants.NOTICE_BAR;
          }
          if (!someResult) {
            items = [];
            HermesBuiltin.arraySpread(obj.currentlyShown, 0);
            someResult = items.some(closure_0(dependencyMap[9]).isExclusiveBypassFatigue);
          }
          if (someResult) {
            const deferredExclusiveCandidates = obj.deferredExclusiveCandidates;
            const result = deferredExclusiveCandidates.set(content.content, content);
            state = obj;
          }
        }
        withContent(obj, content);
        state = obj;
        obj2 = closure_0(dependencyMap[9]);
      } else {
        candidates = obj.candidates;
        const result1 = candidates.set(content.content, content);
        const tmp10 = withUpdateWinner(obj, content.content);
        closure_2 = tmp10;
        state = tmp10.state;
      }
      const set1 = new Set(candidates.currentlyShownGroup);
    });
  });
  if (null != dependencyMap) {
    applyWinnerUpdateResult(dependencyMap);
  }
  let obj2 = closure_0(1266);
}
export function removeCandidateContent(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  dependencyMap = null;
  c3 = false;
  c4 = false;
  closure_0(1266).batchUpdates(() => {
    state.setState((candidates) => {
      const obj = {};
      const merged = Object.assign(candidates);
      obj.candidates = new Map(candidates.candidates);
      const map = new Map(candidates.candidates);
      obj.deferredExclusiveCandidates = new Map(candidates.deferredExclusiveCandidates);
      const map1 = new Map(candidates.deferredExclusiveCandidates);
      obj.currentlyShown = new Set(candidates.currentlyShown);
      set = new Set(candidates.currentlyShown);
      obj.currentlyShownGroup = new Set(candidates.currentlyShownGroup);
      const deferredExclusiveCandidates = obj.deferredExclusiveCandidates;
      deferredExclusiveCandidates.delete(closure_1_0.content);
      const set1 = new Set(candidates.currentlyShownGroup);
      let result = closure_0(dependencyMap[9]).isExclusiveBypassFatigue(closure_1_0.content);
      if (result) {
        const currentlyShown = obj.currentlyShown;
        result = currentlyShown.has(closure_1_0.content);
      }
      if (closure_1_1) {
        candidates = obj.candidates;
        if (!candidates.has(closure_1_0.content)) {
          if (!result) {
            const candidates2 = obj.candidates;
            candidates2.delete(closure_1_0.content);
            if (null != closure_1_0) {
              if (null != closure_1_0.content) {
                const currentlyShown2 = obj.currentlyShown;
                currentlyShown2.delete(closure_1_0.content);
              }
              if (null != closure_1_0.groupName) {
                const currentlyShownGroup = obj.currentlyShownGroup;
                currentlyShownGroup.delete(closure_1_0.groupName);
              }
              const shownFatigableCandidate = obj.shownFatigableCandidate;
              let content;
              if (shownFatigableCandidate != null) {
                content = shownFatigableCandidate.content;
              }
              if (content === closure_1_0.content) {
                obj.shownFatigableCandidate = null;
              }
            }
            return obj;
          }
        }
      }
      const shownFatigableCandidate2 = obj.shownFatigableCandidate;
      let content1;
      if (shownFatigableCandidate2 != null) {
        content1 = shownFatigableCandidate2.content;
      }
      closure_3 = content1 === closure_1_0.content;
      const candidates3 = obj.candidates;
      candidates3.delete(closure_1_0.content);
      if (null != closure_1_0) {
        if (null != closure_1_0.content) {
          const currentlyShown3 = obj.currentlyShown;
          currentlyShown3.delete(closure_1_0.content);
        }
        if (null != closure_1_0.groupName) {
          const currentlyShownGroup2 = obj.currentlyShownGroup;
          currentlyShownGroup2.delete(closure_1_0.groupName);
        }
        const shownFatigableCandidate3 = obj.shownFatigableCandidate;
        let content2;
        if (shownFatigableCandidate3 != null) {
          content2 = shownFatigableCandidate3.content;
        }
        if (content2 === closure_1_0.content) {
          obj.shownFatigableCandidate = null;
        }
      }
      const deferredExclusiveCandidates2 = obj.deferredExclusiveCandidates;
      const first = c4(deferredExclusiveCandidates2.values(), 1)[0];
      if (null != first) {
        const shownFatigableCandidate4 = obj.shownFatigableCandidate;
        let someResult = null != shownFatigableCandidate4;
        if (someResult) {
          someResult = shownFatigableCandidate4.groupName !== constants.NOTICE_BAR;
        }
        if (!someResult) {
          items = [];
          HermesBuiltin.arraySpread(obj.currentlyShown, 0);
          someResult = items.some(closure_0(dependencyMap[9]).isExclusiveBypassFatigue);
        }
        if (!someResult) {
          const deferredExclusiveCandidates3 = obj.deferredExclusiveCandidates;
          deferredExclusiveCandidates3.delete(first.content);
          withContent(obj, first);
        }
      }
      if (closure_1_1) {
        const tmp32 = withUpdateWinner(obj, null);
        closure_2 = tmp32;
        state = tmp32.state;
      } else {
        let tmp30 = closure_3;
        if (!closure_3) {
          tmp30 = 0 === obj.candidates.size;
        }
        closure_4 = tmp30;
        state = obj;
      }
      return state;
    });
  });
  if (null != dependencyMap) {
    applyWinnerUpdateResult(dependencyMap, c3);
  } else if (c4) {
    closure_12 = {};
    c13 = null;
    closure_11.succeed();
    batchInvocationManager.reset();
  }
  let obj = closure_0(1266);
}
export function getLastShownDismissibleContent() {
  let first = closure_14.getState().recentlyShown[0];
  if (first == null) {
    first = null;
  }
  return first;
}
export function getCurrentFatigableWinner() {
  const shownFatigableCandidate = closure_14.getState().shownFatigableCandidate;
  let content;
  if (shownFatigableCandidate != null) {
    content = shownFatigableCandidate.content;
  }
  if (content == null) {
    content = null;
  }
  return content;
}
export function isContentShown(DOUBLE_TAP_TO_REACT_EXPANDED_UPSELL) {
  const currentlyShown = closure_14.getState().currentlyShown;
  return currentlyShown.has(DOUBLE_TAP_TO_REACT_EXPANDED_UPSELL);
}
export function useIsContentShown(USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS) {
  closure_0 = USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS;
  return closure_14((currentlyShown) => {
    currentlyShown = currentlyShown.currentlyShown;
    return currentlyShown.has(closure_0);
  });
}
export function useIsAnyContentShown(arg0) {
  closure_0 = arg0;
  return closure_14((arg0) => {
    let currentlyShown = arg0;
    return currentlyShown.some((item) => {
      currentlyShown = currentlyShown.currentlyShown;
      return currentlyShown.has(item);
    });
  });
}
export function isAnyContentShown(arr) {
  const currentlyShown = closure_14.getState().currentlyShown;
  return arr.find((item) => currentlyShown.has(item));
}
export function getCurrentlyShownCounts() {
  items = [...closure_14.getState().currentlyShown];
  const items1 = [closure_14.getState().currentlyShown.size, items.filter((item) => !closure_1_0(dependencyMap[9]).bypassesFatigue(item)).length];
  return items1;
}
export function reset() {
  closure_0(1266).batchUpdates(() => {
    state.setState(() => {
      const obj = { candidates: new Map(), deferredExclusiveCandidates: null, shownFatigableCandidate: null, prevFatigableCandidate: null, recentlyShown: null, currentlyShown: null, currentlyShownGroup: null, lastWinnerTime: 0, postConnectionOpen: false };
      const map = new Map();
      obj.deferredExclusiveCandidates = new Map();
      obj.recentlyShown = [];
      const map1 = new Map();
      obj.currentlyShown = new Set();
      set = new Set();
      obj.currentlyShownGroup = new Set();
      obj.postConnectionOpen = true;
      return obj;
    });
  });
  closure_12 = {};
  c13 = null;
  closure_11.succeed();
  batchInvocationManager.reset();
}
export function resetFatigueCooldown() {
  closure_0(1266).batchUpdates(() => {
    state.setState((candidates) => {
      const obj = {};
      const merged = Object.assign(candidates);
      obj.candidates = new Map(candidates.candidates);
      const map = new Map(candidates.candidates);
      obj.deferredExclusiveCandidates = new Map(candidates.deferredExclusiveCandidates);
      const map1 = new Map(candidates.deferredExclusiveCandidates);
      obj.currentlyShown = new Set(candidates.currentlyShown);
      set = new Set(candidates.currentlyShown);
      obj.currentlyShownGroup = new Set(candidates.currentlyShownGroup);
      obj.prevFatigableCandidate = null;
      obj.lastWinnerTime = 0;
      return obj;
    });
  });
}
export function isPostConnectionOpen() {
  return closure_14.getState().postConnectionOpen;
}
export { dismissibleContentShownStateStore };