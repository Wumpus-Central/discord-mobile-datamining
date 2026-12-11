// discord_app/modules/applications/ApplicationActionCreators.tsx
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import ApplicationDirectoryApplicationsStore from "../global_discovery_apps/stores/ApplicationDirectoryApplicationsStore.tsx";
import ApplicationRecord from "../../records/ApplicationRecord.tsx";
import ApplicationStore from "ApplicationStore.tsx";
import Dispatcher_mod from "../../Dispatcher.tsx";

let obj4 = fn;
function fetchApplication() {
  const self = this;
  const apply = closure_11.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_11 = async function _fetchApplication(arg0) {
  if (c8 === 2) {
    c8 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c8 = 2;
      if (0 === c7) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_4 = tmp3;
          closure_3 = tmp7;
          closure_131_1 = undefined;
          closure_131_2 = undefined;
          closure_131_0 = closure_0;
          let flag = closure_1;
          if (closure_1 === undefined) {
            flag = false;
          }
          closure_131_1 = flag;
          closure_131_2 = closure_2;
          closure_131_3 = undefined;
          c7 = 1;
          c8 = 1;
          return { value: "format", done: null };
        }
      } else if (1 === tmp7) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          obj4 = { value, done: true };
          return obj4;
        } else if (typeof closure_131_1 === "object") {
          c8 = 3;
          const obj6 = {
            value: (function fetchApplicationOpportunistically() {
              const self = this;
              const apply = closure_1_18.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            })(closure_131_0),
            done: true,
          };
          return obj6;
        } else {
          const obj7 = { type: "APPLICATION_FETCH", applicationId: closure_131_0 };
          closure_132_1(closure_132_2[5]).dispatch(obj7);
          c6 = 1;
          const HTTP = closure_132_0(closure_132_2[6]).HTTP;
          const request = {
            url: closure_132_7.APPLICATION_PUBLIC(closure_131_0),
            query: null,
            oldFormErrors: true,
            signal: null,
            rejectWithError: null,
          };
          const obj8 = { with_guild: closure_131_1 };
          request.query = obj8;
          request.signal = closure_131_2;
          const obj12 = closure_132_1(closure_132_2[5]);
          request.rejectWithError = closure_132_0(closure_132_2[6]).rejectWithMigratedError();
          c7 = 3;
          c8 = 1;
          const obj9 = { value: HTTP.get(request), done: false };
          return obj9;
        }
      } else if (2 === tmp7) {
        c6 = 0;
        closure_131_4 = closure_5;
        const obj10 = { type: "APPLICATION_FETCH_FAIL", applicationId: closure_131_0 };
        closure_132_1(closure_132_2[5]).dispatch(obj10);
        throw closure_131_4;
      } else if (arg0 === 1) {
        c8 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 0;
        c8 = 3;
        const obj11 = { value, done: true };
        return obj11;
      } else {
        closure_131_3 = value;
        const obj13 = { type: "APPLICATION_FETCH_SUCCESS", application: closure_131_3.body, isHydrated: true };
        closure_132_1(closure_132_2[5]).dispatch(obj13);
        c6 = 0;
        c8 = 3;
        const obj14 = { value: closure_131_3.body, done: true };
        return obj14;
      }
    } catch (tmp27) {
      closure_5 = tmp27;
      if (tmp4 === c6) {
        c8 = tmp2;
        throw tmp27;
      } else {
        c7 = tmp;
      }
    }
  }
};
let closure_18 = async function _fetchApplicationOpportunistically(arg0) {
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
      return { value: "IconComponent", done: "IconComponent" };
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
          closure_2 = tmp5;
          const finish = tmp2;
          closure_129_0 = closure_0;
          items = [closure_0];
          c3 = 1;
          c4 = 1;
          obj4 = { value: value.fetchMany(items), done: false };
          return obj4;
        }
      } else if (1 === tmp5) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          c3 = 2;
          c4 = 1;
          const obj6 = { value: closure_130_15.waitForPendingLoad(closure_129_0), done: false };
          return obj6;
        }
      } else if (2 === tmp5) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          c3 = 3;
          c4 = 1;
          const obj8 = {
            value: (function waitForApplicationFetch(application_id) {
              closure_0 = application_id;
              if (closure_6.isFetchingApplication(application_id)) {
                value = map.get(application_id);
                if (null != value) {
                  return value.promise;
                } else {
                  const promise = new Promise((arg0) => {
                    closure_0 = arg0;
                    function handleChange() {
                      if (!closure_2_6.isFetchingApplication(closure_0)) {
                        if (typeof e === "function") {
                          const _clearTimeout = clearTimeout;
                          clearTimeout(closure_129_2);
                          closure_2_6.removeChangeListener(closure_129_1);
                          set.delete(closure_0);
                          closure_129_0();
                        } else {
                          throw new TypeError("Trying to call a non-function");
                        }
                      }
                    }
                    const timeout = setTimeout(() => {
                      if (typeof e === "function") {
                        const _clearTimeout = clearTimeout;
                        clearTimeout(closure_129_2);
                        closure_2_6.removeChangeListener(closure_129_1);
                        set.delete(closure_0);
                        closure_129_0();
                      } else {
                        throw new TypeError("Trying to call a non-function");
                      }
                    }, 30000);
                    function e() {
                      clearTimeout(closure_2);
                      closure_3_6.removeChangeListener(e);
                      map.delete(closure_0);
                      closure_0();
                    }
                    closure_1_6.addChangeListener(handleChange);
                  });
                  const obj2 = { promise, finish };
                  const result = map.set(application_id, obj2);
                  return promise;
                }
              } else {
                return Promise.resolve();
              }
            })(closure_129_0),
            done: false,
          };
          return obj8;
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        c4 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp14) {
      c4 = tmp;
      throw tmp14;
    }
  }
};
function useApplication(applicationId, obj) {
  let tmp2;
  if (typeof obj !== "object") {
    tmp2 = obj;
  }
  return typeof obj === "object" ? closure_16 : fetchStore(applicationId, tmp2);
}
const Constants = fn(1071);
({ Endpoints: metroImportDefault, NOOP: closure_8, QueryIds } = Constants);
let initialize = fn(504);
const fetchStore = initialize.createFetchStore(ApplicationStore, {
  getQueryId: QueryIds.APPLICATIONS,
  get(application_id) {
    let flag = arg1;
    if (arg1 === undefined) {
      flag = false;
    }
    let tmp = null;
    if (null != application_id) {
      if (flag) {
        let application = ApplicationStore.getApplication(application_id);
        if (application == null) {
          application = null;
        }
        let tmp3 = application;
      } else {
        tmp3 = null;
      }
      tmp = tmp3;
    }
    return tmp;
  },
  load(arg0) {
    if (null != arg0) {
      let nextPromise = fetchApplication(arg0, false).then(React5);
      const promise = fetchApplication(arg0, false);
    } else {
      nextPromise = Promise.resolve();
    }
    return nextPromise;
  },
  getIsLoading(application_id) {
    let result = null != application_id;
    if (result) {
      result = ApplicationStore.isFetchingApplication(application_id);
    }
    return result;
  },
});
let c13 = 120000;
let c14 = "9223372036854775807";
class OpportunisticApplicationQueue {
  constructor() {
    obj = Object.create(new.target.prototype);
    map = new Map();
    obj.pendingLoads = map;
    set = new Set();
    obj.notFoundIds = set;
    obj.unsentIds = [];
    obj.batchTimeoutId = null;
    obj.isBatchInFlight = false;
    obj.nextRequestAtMs = 0;
    obj.rateLimitedUntilMs = 0;
    set1 = new Set();
    obj.otherFetchIds = set1;
    obj.isDispatchingOwnFetch = false;
    obj.sessionGeneration = 0;
    closure_0 = obj;
    obj.sendBatch = closure_3(async () => {
      if (c9 === 2) {
        c9 = 3;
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
        while (true) {
          c9 = 2;
          let tmp5 = c8;
          if (0 === c8) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c9 = 3;
              obj4 = { value, done: true };
              return obj4;
            } else {
              set = tmp;
              closure_4 = tmp2;
              let sessionGeneration;
              closure_132_3 = undefined;
              let body;
              closure_132_5 = undefined;
              closure_132_6 = undefined;
              closure_132_7 = undefined;
              let retryAfter;
              closure_132_9 = undefined;
              closure_132_10 = undefined;
              closure_132_11 = undefined;
              closure_132_12 = undefined;
              closure_132_13 = undefined;
              closure_132_14 = undefined;
              closure_132_15 = undefined;
              closure_132_16 = undefined;
              closure_132_17 = undefined;
              obj.batchTimeoutId = null;
              let unsentIds1 = obj.unsentIds;
              let substr = unsentIds1.slice(0, 25);
              let unsentIds2 = obj.unsentIds;
              obj.unsentIds = unsentIds2.slice(25);
              let found = substr.filter((item) => {
                let isSettledResult = closure_1_0.isSettled(item);
                if (!isSettledResult) {
                  isSettledResult = fetchingApplication.isFetchingApplication(item);
                }
                return isSettledResult;
              });
              closure_132_0 = found;
              let settleResult = obj.settle(found);
              let found1 = substr.filter((item) => !closure_1_0.includes(item));
              closure_132_1 = found1;
              if (0 !== found1.length) {
                sessionGeneration = obj.sessionGeneration;
                obj.isBatchInFlight = true;
                let otherFetchIds5 = obj.otherFetchIds;
                let clearResult = otherFetchIds5.clear();
                let _performance3 = performance;
                obj.nextRequestAtMs = performance.now() + 5000;
                obj.isDispatchingOwnFetch = true;
                let obj2 = closure_1(closure_2[5]);
                let obj6 = { type: "APPLICATIONS_FETCH", applicationIds: found1 };
                let dispatchResult = obj2.dispatch(obj6);
                obj.isDispatchingOwnFetch = false;
                constants = 2;
                let HTTP = closure_0(closure_2[6]).HTTP;
                let request = { url: null, query: null, timeout: 30000, oldFormErrors: true, rejectWithError: null };
                request.url = constants.APPLICATIONS_PUBLIC;
                let _URLSearchParams = URLSearchParams;
                let tmp151 = new.target;
                let tmp152 = new.target;
                let str = new URLSearchParams(
                  found1.map((item) => {
                    items = ["application_ids", item];
                    return items;
                  }),
                );
                request.query = str.toString();
                let obj5 = closure_0(closure_2[6]);
                request.rejectWithError = obj5.rejectWithMigratedError();
                c8 = 3;
                c9 = 1;
                let obj7 = { value: HTTP.get(request), done: false };
                return obj7;
              } else {
                let scheduleBatchResult = obj.scheduleBatch();
                c9 = 3;
              }
            }
          } else if (1 === tmp5) {
            constants = 0;
            if (sessionGeneration === closure_133_0.sessionGeneration) {
              closure_133_0.isBatchInFlight = false;
              let otherFetchIds4 = closure_133_0.otherFetchIds;
              let clearResult1 = otherFetchIds4.clear();
              let scheduleBatchResult1 = closure_133_0.scheduleBatch();
            }
            throw fetchingApplication;
          } else {
            if (2 === tmp5) {
              constants = 1;
              closure_132_18 = fetchingApplication;
              if (sessionGeneration === closure_133_0.sessionGeneration) {
                let status;
                if (closure_132_18 != null) {
                  status = closure_132_18.status;
                }
                closure_132_7 = status;
                if (429 === closure_132_7) {
                  retryAfter = closure_132_18.retryAfter;
                  let num5 = 5000;
                  if (typeof retryAfter === "number") {
                    num5 = 5000;
                    if (retryAfter > 0) {
                      num5 = 1000 * retryAfter;
                    }
                  }
                  closure_132_9 = num5;
                  let _Math = Math;
                  let _performance = performance;
                  closure_133_0.nextRequestAtMs = Math.max(
                    closure_133_0.nextRequestAtMs,
                    performance.now() + closure_132_9,
                  );
                  let _Math2 = Math;
                  let _performance2 = performance;
                  closure_133_0.rateLimitedUntilMs = Math.max(
                    closure_133_0.rateLimitedUntilMs,
                    performance.now() + closure_132_9,
                  );
                  closure_132_10 = function isWithinBudget(rateLimitWaitMs) {
                    let tmp = null != rateLimitWaitMs;
                    if (tmp) {
                      rateLimitWaitMs.rateLimitWaitMs = rateLimitWaitMs.rateLimitWaitMs + closure_1_9;
                      tmp = rateLimitWaitMs.rateLimitWaitMs <= closure_3_13;
                    }
                    return tmp;
                  };
                  closure_132_11 = [];
                  closure_132_12 = [];
                  closure_1 = closure_132_1;
                  closure_0 = closure_132_1[Symbol.iterator]();
                  while (closure_0 !== undefined) {
                    constants = 3;
                    closure_132_13 = tmp62;
                    let pendingLoads2 = closure_133_0.pendingLoads;
                    closure_132_14 = pendingLoads2.get(closure_132_13);
                    if (closure_132_10(closure_132_14)) {
                      if (closure_132_14.rateLimitRetries < 3) {
                        closure_132_14.rateLimitRetries = closure_132_14.rateLimitRetries + 1;
                        let arr2 = closure_132_11.push(closure_132_13);
                        constants = 1;
                        continue;
                      }
                    }
                    let arr3 = closure_132_12.push(closure_132_13);
                  }
                  closure_132_15 = [];
                  closure_132_16 = [];
                  let unsentIds = closure_133_0.unsentIds;
                  closure_2 = unsentIds[Symbol.iterator]();
                  while (closure_2 !== undefined) {
                    constants = 4;
                    closure_132_17 = tmp80;
                    let pendingLoads = closure_133_0.pendingLoads;
                    if (closure_132_10(pendingLoads.get(closure_132_17))) {
                      let arr = closure_132_15;
                    } else {
                      arr = closure_132_16;
                    }
                    let arr4 = arr.push(closure_132_17);
                    constants = 1;
                    continue;
                  }
                  let settleResult1 = closure_133_0.settle(closure_132_16, closure_132_18);
                  items = [];
                  let arraySpreadResult = HermesBuiltin.arraySpread(
                    closure_132_15,
                    HermesBuiltin.arraySpread(closure_132_11, 0),
                  );
                  closure_133_0.unsentIds = items;
                  let releaseFetchingMarksResult = closure_133_0.releaseFetchingMarks(closure_132_11);
                  let failResult = closure_133_0.fail(closure_132_12, closure_132_18);
                } else {
                  let failResult1 = closure_133_0.fail(closure_132_1, closure_132_18);
                }
              }
            } else if (3 === tmp5) {
              if (arg0 === 1) {
                c9 = 3;
                throw value;
              } else if (arg0 === 2) {
                constants = 0;
                if (sessionGeneration === closure_133_0.sessionGeneration) {
                  closure_133_0.isBatchInFlight = false;
                  let otherFetchIds2 = closure_133_0.otherFetchIds;
                  let clearResult2 = otherFetchIds2.clear();
                  let scheduleBatchResult2 = closure_133_0.scheduleBatch();
                }
                c9 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                closure_132_3 = value;
                if (sessionGeneration !== closure_133_0.sessionGeneration) {
                  constants = 0;
                  if (sessionGeneration === closure_133_0.sessionGeneration) {
                    closure_133_0.isBatchInFlight = false;
                    let otherFetchIds = closure_133_0.otherFetchIds;
                    let clearResult3 = otherFetchIds.clear();
                    let scheduleBatchResult3 = closure_133_0.scheduleBatch();
                  }
                  c9 = 3;
                  return { value: "IconComponent", done: "IconComponent" };
                } else {
                  body = closure_132_3.body;
                  let _Set = Set;
                  let tmp168 = new.target;
                  let tmp169 = new.target;
                  set = new Set(body.map((id) => id.id));
                  closure_132_5 = set;
                  closure_132_6 = closure_132_1.filter((item) => !set.has(item));
                  let item = closure_132_6.forEach((item) => {
                    const notFoundIds = closure_1_0.notFoundIds;
                    return notFoundIds.add(item);
                  });
                  let obj9 = closure_1(closure_2[5]);
                  let obj8 = {
                    type: "APPLICATIONS_FETCH_SUCCESS",
                    applications: null,
                    unknownApplicationIds: null,
                    isHydrated: true,
                  };
                  obj8.applications = body;
                  obj8.unknownApplicationIds = closure_132_6;
                  let dispatchResult1 = obj9.dispatch(obj8);
                  let settleResult2 = closure_133_0.settle(closure_132_1);
                  constants = 1;
                }
              }
            } else if (4 === tmp5) {
              constants = 1;
              closure_0.return();
              throw fetchingApplication;
            } else {
              constants = 1;
              closure_2.return();
              throw fetchingApplication;
            }
            constants = 0;
            if (sessionGeneration === closure_133_0.sessionGeneration) {
              closure_133_0.isBatchInFlight = false;
              let otherFetchIds6 = closure_133_0.otherFetchIds;
              let clearResult4 = otherFetchIds6.clear();
              let scheduleBatchResult4 = closure_133_0.scheduleBatch();
            }
          }
          constants = 0;
          if (sessionGeneration === closure_133_0.sessionGeneration) {
            closure_133_0.isBatchInFlight = false;
            let otherFetchIds3 = closure_133_0.otherFetchIds;
            let clearResult5 = otherFetchIds3.clear();
            let scheduleBatchResult5 = closure_133_0.scheduleBatch();
          }
          c9 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      }
    });
    return obj;
  }
}
const prototype = OpportunisticApplicationQueue.prototype;
prototype["isNotFound"] = function isNotFound(application_id) {
  const notFoundIds = this.notFoundIds;
  return notFoundIds.has(application_id);
};
prototype["load"] = function load(arg0) {
  const self = this;
  const pendingLoads = this.pendingLoads;
  value = pendingLoads.get(arg0);
  if (null != value) {
    return value.promise;
  } else {
    const _performance = performance;
    if (self.nextRequestAtMs - performance.now() > c13) {
      const _Error = Error;
      const error = new Error("Opportunistic application loads are paused by a rate limit");
      return Promise.reject(error);
    } else {
      const promise = new Promise((arg0, arg1) => {
        closure_0 = arg0;
        closure_1 = arg1;
      });
      const _Math = Math;
      const _performance2 = performance;
      const pendingLoads2 = self.pendingLoads;
      const obj = {
        promise,
        resolve,
        reject: importDefault,
        rateLimitRetries: 0,
        rateLimitWaitMs: Math.max(0, self.rateLimitedUntilMs - performance.now()),
      };
      const result = pendingLoads2.set(arg0, obj);
      const unsentIds = self.unsentIds;
      unsentIds.push(arg0);
      self.scheduleBatch();
      return promise;
    }
  }
};
prototype["noteFetch"] = function noteFetch(applicationIds) {
  const self = this;
  if (tmp) {
    const item = applicationIds.forEach((item) => {
      const otherFetchIds = self.otherFetchIds;
      return otherFetchIds.add(item);
    });
  }
};
prototype["waitForPendingLoad"] = function waitForPendingLoad(arg0) {
  closure_0 = arg0;
  const self = this;
  return (async () => {
    const pendingLoads = self.pendingLoads;
    value = pendingLoads.get(closure_0);
    if (value != null) {
      const promise = value.promise;
    }
    await promise;
    if (1 === tmp6) {
      c2 = 0;
      c0 = 3;
    } else if (arg0 === 1) {
      c0 = 3;
      throw value;
    } else if (arg0 !== 2) {
      c2 = 0;
    }
    return value;
  })();
};
prototype["reset"] = function reset() {
  const self = this;
  this.sessionGeneration = this.sessionGeneration + 1;
  if (null != this.batchTimeoutId) {
    const _clearTimeout = clearTimeout;
    clearTimeout(self.batchTimeoutId);
    self.batchTimeoutId = null;
  }
  self.isBatchInFlight = false;
  self.nextRequestAtMs = 0;
  self.rateLimitedUntilMs = 0;
  const otherFetchIds = self.otherFetchIds;
  otherFetchIds.clear();
  self.unsentIds = [];
  const notFoundIds = self.notFoundIds;
  notFoundIds.clear();
  ({ pendingLoads, settle } = self);
  settle(Array.from(pendingLoads.keys()));
};
prototype["isSettled"] = function isSettled(application_id) {
  let isHydratedResult = ApplicationStore.isHydrated(application_id);
  if (!isHydratedResult) {
    const self = this;
    const notFoundIds = this.notFoundIds;
    isHydratedResult = notFoundIds.has(application_id);
  }
  return isHydratedResult;
};
prototype["settle"] = function settle(arg0, arg1) {
  const self = this;
  const iter = arg0[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let pendingLoads = self.pendingLoads;
    value = pendingLoads.get(nextResult);
    let pendingLoads2 = self.pendingLoads;
    let deleteResult = pendingLoads2.delete(nextResult);
    if (null != arg1) {
      if (value != null) {
        let rejectResult = value.reject(arg1);
      }
    } else if (value != null) {
      let resolveResult = value.resolve();
    }
    continue;
  }
};
prototype["releaseFetchingMarks"] = function releaseFetchingMarks(arr) {
  const self = this;
  const found = arr.filter((item) => {
    const otherFetchIds = self.otherFetchIds;
    return !otherFetchIds.has(item);
  });
  if (found.length > 0) {
    const obj2 = { type: "APPLICATIONS_FETCH_FAIL", applicationIds: found, isTransient: true };
    Dispatcher.dispatch(obj2);
  }
};
prototype["fail"] = function fail(arr, arg1) {
  this.releaseFetchingMarks(arr);
  this.settle(arr, arg1);
};
prototype["scheduleBatch"] = function scheduleBatch() {
  const self = this;
  let tmp = null != this.batchTimeoutId || self.isBatchInFlight;
  if (!tmp) {
    tmp = 0 === self.unsentIds.length;
  }
  if (!tmp) {
    const _setTimeout = setTimeout;
    const _Math = Math;
    const _performance = performance;
    self.batchTimeoutId = setTimeout(self.sendBatch, Math.max(100, self.nextRequestAtMs - performance.now()));
  }
};
obj4 = Object.create(OpportunisticApplicationQueue.prototype);
obj4.pendingLoads = new Map();
let map = new Map();
let obj = {
  createApplication(arg0) {
    ({ name: obj4, guildId: importDefault, type: dependencyMap, teamId: asyncGeneratorStep } = arg0);
    return (async () => {
      const HTTP = tmp5(1287).HTTP;
      const request = {
        url: constants.APPLICATIONS,
        body: { name, type, guild_id, team_id },
        rejectWithError: tmp5(1287).rejectWithMigratedError(),
      };
      await HTTP.post(request);
      const body = value.body;
      let tmp8 = null != closure_129_1;
      if (tmp8) {
        tmp8 = null != closure_129_2;
      }
      if (tmp8) {
        tmp2(572).dispatch({ type: "APPLICATION_FETCH_SUCCESS", application: body });
        tmp2(572);
      }
      return body;
    })();
  },
  getApplicationsForGuild(arg0, arg1) {
    closure_0 = arg0;
    let obj = arg1;
    if (arg1 === undefined) {
      obj = {};
    }
    const includeTeam = obj.includeTeam;
    closure_2 = Object.assign(obj, Object.assign({ includeTeam: 0 }));
    return (async () => {
      const HTTP = tmp5(1287).HTTP;
      const request = { url: closure_1_7.GUILD_APPLICATIONS(tmp5), query: null, rejectWithError: null };
      obj4 = {};
      const merged = Object.assign(closure_2);
      obj4.include_team = includeTeam;
      request.query = obj4;
      request.rejectWithError = tmp5(1287).rejectWithMigratedError();
      await HTTP.get(request);
      const body = value.body;
      tmp2(572).dispatch({ type: "APPLICATIONS_FETCH_SUCCESS", applications: body });
      return body;
    })();
  },
  getEmbeddedApplicationsForGuild(arg0, arg1, arg2) {
    closure_0 = arg0;
    closure_1 = arg1;
    closure_2 = arg2;
    return (async () => {
      const surface = tmp2;
      const HTTP = tmp5(channel_id[6]).HTTP;
      const request = {
        url: closure_1_7.GUILD_EMBEDDED_APPLICATIONS(tmp5),
        query: { channel_id, surface },
        rejectWithError: tmp5(channel_id[6]).rejectWithMigratedError(),
      };
      await HTTP.get(request);
      items = value.body.items;
      surface(channel_id[5]).dispatch({
        type: "GUILD_EMBEDDED_APPLICATIONS_FETCH_SUCCESS",
        guildId: closure_129_0,
        surface: closure_129_1,
        items,
      });
      return items;
    })();
  },
  transferApplication(arg0) {
    ({ applicationId: obj4, teamId: importDefault } = arg0);
    return (async () => {
      const HTTP = tmp5(1287).HTTP;
      const request = {
        url: closure_1_7.APPLICATION_OWNER_TRANSFER(resolve),
        body: { team_id },
        rejectWithError: tmp5(1287).rejectWithMigratedError(),
      };
      await HTTP.post(request);
      const body = value.body;
      tmp2(572).dispatch({ type: "APPLICATION_FETCH_SUCCESS", application: body });
      return body;
    })();
  },
  fetchApplications(arg0) {
    closure_0 = arg0;
    let flag = arg1;
    if (arg1 === undefined) {
      flag = true;
    }
    return (async () => {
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
              const obj5 = { value, done: true };
              return obj5;
            } else {
              closure_128_1 = undefined;
              let body;
              closure_128_3 = undefined;
              closure_128_4 = undefined;
              closure_128_0 = tmp5;
              let arr = tmp5;
              if (!flag) {
                const found = tmp5.filter(function shouldFetch(item) {
                  const tmp = null != application.getApplication(item) && application.isHydrated(item);
                  let tmp2 = !tmp;
                  if (!tmp) {
                    tmp2 = !application.isFetchingApplication(item);
                  }
                  if (tmp2) {
                    tmp2 = !application.didFetchingApplicationFail(item);
                  }
                  if (tmp2) {
                    tmp2 = item.length > 0;
                  }
                  return tmp2;
                });
                closure_128_0 = found;
                arr = found;
              }
              if (arr.length > 0) {
                const obj6 = { type: "APPLICATIONS_FETCH", applicationIds: arr };
                tmp3(tmp32[5]).dispatch(obj6);
                c3 = 1;
                const HTTP = tmp5(tmp32[6]).HTTP;
                const request = {
                  url: constants.APPLICATIONS_PUBLIC,
                  query: null,
                  oldFormErrors: true,
                  rejectWithError: null,
                };
                const _URLSearchParams = URLSearchParams;
                const str = new URLSearchParams(
                  arr.map((item) => {
                    items = ["application_ids", item];
                    return items;
                  }),
                );
                request.query = str.toString();
                obj4 = tmp3(tmp32[5]);
                request.rejectWithError = tmp5(tmp32[6]).rejectWithMigratedError();
                c4 = 2;
                c5 = 1;
                const obj8 = { value: HTTP.get(request), done: false };
                return obj8;
              } else {
                c5 = 3;
              }
            }
          } else if (1 === tmp8) {
            c3 = 0;
            closure_128_5 = tmp32;
            if (429 !== closure_128_5.status) {
              const obj9 = { type: "APPLICATIONS_FETCH_FAIL", applicationIds: closure_128_0 };
              tmp3(tmp32[5]).dispatch(obj9);
              const obj2 = tmp3(tmp32[5]);
            }
            throw closure_128_5;
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_128_1 = value;
            c3 = 0;
            body = closure_128_1.body;
            const _Set = Set;
            set = new Set(body.map((id) => id.id));
            closure_128_3 = set;
            closure_128_4 = closure_128_0.filter((item) => !set.has(item));
            const obj10 = {
              type: "APPLICATIONS_FETCH_SUCCESS",
              applications: closure_128_1.body,
              unknownApplicationIds: closure_128_4,
              isHydrated: true,
            };
            tmp3(tmp32[5]).dispatch(obj10);
            const obj11 = tmp3(tmp32[5]);
          }
          c3 = 0;
          c5 = 3;
          const obj = { value, done: true };
          return obj;
        } catch (tmp32) {
          if (tmp4 === c3) {
            c5 = tmp2;
            throw tmp32;
          } else {
            c4 = tmp;
          }
        }
      }
    })();
  },
  fetchApplication,
};
let obj3 = {
  getQueryId: QueryIds.APPLICATIONS,
  get(application_id) {
    let flag = arg1;
    if (arg1 === undefined) {
      flag = false;
    }
    let tmp = null;
    if (null != application_id) {
      if (flag) {
        let application = ApplicationStore.getApplication(application_id);
        if (application == null) {
          application = null;
        }
        let tmp3 = application;
      } else {
        tmp3 = null;
      }
      tmp = tmp3;
    }
    return tmp;
  },
  load(arg0) {
    if (null != arg0) {
      let nextPromise = fetchApplication(arg0, false).then(React5);
      const promise = fetchApplication(arg0, false);
    } else {
      nextPromise = Promise.resolve();
    }
    return nextPromise;
  },
  getIsLoading(application_id) {
    let result = null != application_id;
    if (result) {
      result = ApplicationStore.isFetchingApplication(application_id);
    }
    return result;
  },
};
obj4.notFoundIds = new Set();
obj4.unsentIds = [];
obj4.batchTimeoutId = null;
obj4.isBatchInFlight = false;
obj4.nextRequestAtMs = 0;
obj4.rateLimitedUntilMs = 0;
let set = new Set();
obj4.otherFetchIds = new Set();
obj4.isDispatchingOwnFetch = false;
obj4.sessionGeneration = 0;
obj4.sendBatch = asyncGeneratorStep(async () => {
  if (c9 === 2) {
    c9 = 3;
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
    while (true) {
      c9 = 2;
      let tmp5 = c8;
      if (0 === c8) {
        if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else if (arg0 === 2) {
          c9 = 3;
          obj4 = { value, done: true };
          return obj4;
        } else {
          set = tmp;
          closure_4 = tmp2;
          let sessionGeneration;
          closure_132_3 = undefined;
          let body;
          closure_132_5 = undefined;
          closure_132_6 = undefined;
          closure_132_7 = undefined;
          let retryAfter;
          closure_132_9 = undefined;
          closure_132_10 = undefined;
          closure_132_11 = undefined;
          closure_132_12 = undefined;
          closure_132_13 = undefined;
          closure_132_14 = undefined;
          closure_132_15 = undefined;
          closure_132_16 = undefined;
          closure_132_17 = undefined;
          obj.batchTimeoutId = null;
          let unsentIds1 = obj.unsentIds;
          let substr = unsentIds1.slice(0, 25);
          let unsentIds2 = obj.unsentIds;
          obj.unsentIds = unsentIds2.slice(25);
          let found = substr.filter((item) => {
            let isSettledResult = closure_1_0.isSettled(item);
            if (!isSettledResult) {
              isSettledResult = fetchingApplication.isFetchingApplication(item);
            }
            return isSettledResult;
          });
          closure_132_0 = found;
          let settleResult = obj.settle(found);
          let found1 = substr.filter((item) => !closure_1_0.includes(item));
          closure_132_1 = found1;
          if (0 !== found1.length) {
            sessionGeneration = obj.sessionGeneration;
            obj.isBatchInFlight = true;
            let otherFetchIds5 = obj.otherFetchIds;
            let clearResult = otherFetchIds5.clear();
            let _performance3 = performance;
            obj.nextRequestAtMs = performance.now() + 5000;
            obj.isDispatchingOwnFetch = true;
            let obj2 = closure_1(closure_2[5]);
            let obj6 = { type: "APPLICATIONS_FETCH", applicationIds: found1 };
            let dispatchResult = obj2.dispatch(obj6);
            obj.isDispatchingOwnFetch = false;
            constants = 2;
            let HTTP = closure_0(closure_2[6]).HTTP;
            let request = { url: null, query: null, timeout: 30000, oldFormErrors: true, rejectWithError: null };
            request.url = constants.APPLICATIONS_PUBLIC;
            let _URLSearchParams = URLSearchParams;
            let tmp151 = new.target;
            let tmp152 = new.target;
            let str = new URLSearchParams(
              found1.map((item) => {
                items = ["application_ids", item];
                return items;
              }),
            );
            request.query = str.toString();
            let obj5 = closure_0(closure_2[6]);
            request.rejectWithError = obj5.rejectWithMigratedError();
            c8 = 3;
            c9 = 1;
            let obj7 = { value: HTTP.get(request), done: false };
            return obj7;
          } else {
            let scheduleBatchResult = obj.scheduleBatch();
            c9 = 3;
          }
        }
      } else if (1 === tmp5) {
        constants = 0;
        if (sessionGeneration === closure_133_0.sessionGeneration) {
          closure_133_0.isBatchInFlight = false;
          let otherFetchIds4 = closure_133_0.otherFetchIds;
          let clearResult1 = otherFetchIds4.clear();
          let scheduleBatchResult1 = closure_133_0.scheduleBatch();
        }
        throw fetchingApplication;
      } else {
        if (2 === tmp5) {
          constants = 1;
          closure_132_18 = fetchingApplication;
          if (sessionGeneration === closure_133_0.sessionGeneration) {
            let status;
            if (closure_132_18 != null) {
              status = closure_132_18.status;
            }
            closure_132_7 = status;
            if (429 === closure_132_7) {
              retryAfter = closure_132_18.retryAfter;
              let num5 = 5000;
              if (typeof retryAfter === "number") {
                num5 = 5000;
                if (retryAfter > 0) {
                  num5 = 1000 * retryAfter;
                }
              }
              closure_132_9 = num5;
              let _Math = Math;
              let _performance = performance;
              closure_133_0.nextRequestAtMs = Math.max(
                closure_133_0.nextRequestAtMs,
                performance.now() + closure_132_9,
              );
              let _Math2 = Math;
              let _performance2 = performance;
              closure_133_0.rateLimitedUntilMs = Math.max(
                closure_133_0.rateLimitedUntilMs,
                performance.now() + closure_132_9,
              );
              closure_132_10 = function isWithinBudget(rateLimitWaitMs) {
                let tmp = null != rateLimitWaitMs;
                if (tmp) {
                  rateLimitWaitMs.rateLimitWaitMs = rateLimitWaitMs.rateLimitWaitMs + closure_1_9;
                  tmp = rateLimitWaitMs.rateLimitWaitMs <= closure_3_13;
                }
                return tmp;
              };
              closure_132_11 = [];
              closure_132_12 = [];
              closure_1 = closure_132_1;
              closure_0 = closure_132_1[Symbol.iterator]();
              while (closure_0 !== undefined) {
                constants = 3;
                closure_132_13 = tmp62;
                let pendingLoads2 = closure_133_0.pendingLoads;
                closure_132_14 = pendingLoads2.get(closure_132_13);
                if (closure_132_10(closure_132_14)) {
                  if (closure_132_14.rateLimitRetries < 3) {
                    closure_132_14.rateLimitRetries = closure_132_14.rateLimitRetries + 1;
                    let arr2 = closure_132_11.push(closure_132_13);
                    constants = 1;
                    continue;
                  }
                }
                let arr3 = closure_132_12.push(closure_132_13);
              }
              closure_132_15 = [];
              closure_132_16 = [];
              let unsentIds = closure_133_0.unsentIds;
              closure_2 = unsentIds[Symbol.iterator]();
              while (closure_2 !== undefined) {
                constants = 4;
                closure_132_17 = tmp80;
                let pendingLoads = closure_133_0.pendingLoads;
                if (closure_132_10(pendingLoads.get(closure_132_17))) {
                  let arr = closure_132_15;
                } else {
                  arr = closure_132_16;
                }
                let arr4 = arr.push(closure_132_17);
                constants = 1;
                continue;
              }
              let settleResult1 = closure_133_0.settle(closure_132_16, closure_132_18);
              items = [];
              let arraySpreadResult = HermesBuiltin.arraySpread(
                closure_132_15,
                HermesBuiltin.arraySpread(closure_132_11, 0),
              );
              closure_133_0.unsentIds = items;
              let releaseFetchingMarksResult = closure_133_0.releaseFetchingMarks(closure_132_11);
              let failResult = closure_133_0.fail(closure_132_12, closure_132_18);
            } else {
              let failResult1 = closure_133_0.fail(closure_132_1, closure_132_18);
            }
          }
        } else if (3 === tmp5) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            constants = 0;
            if (sessionGeneration === closure_133_0.sessionGeneration) {
              closure_133_0.isBatchInFlight = false;
              let otherFetchIds2 = closure_133_0.otherFetchIds;
              let clearResult2 = otherFetchIds2.clear();
              let scheduleBatchResult2 = closure_133_0.scheduleBatch();
            }
            c9 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            closure_132_3 = value;
            if (sessionGeneration !== closure_133_0.sessionGeneration) {
              constants = 0;
              if (sessionGeneration === closure_133_0.sessionGeneration) {
                closure_133_0.isBatchInFlight = false;
                let otherFetchIds = closure_133_0.otherFetchIds;
                let clearResult3 = otherFetchIds.clear();
                let scheduleBatchResult3 = closure_133_0.scheduleBatch();
              }
              c9 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            } else {
              body = closure_132_3.body;
              let _Set = Set;
              let tmp168 = new.target;
              let tmp169 = new.target;
              set = new Set(body.map((id) => id.id));
              closure_132_5 = set;
              closure_132_6 = closure_132_1.filter((item) => !set.has(item));
              let item = closure_132_6.forEach((item) => {
                const notFoundIds = closure_1_0.notFoundIds;
                return notFoundIds.add(item);
              });
              let obj9 = closure_1(closure_2[5]);
              let obj8 = {
                type: "APPLICATIONS_FETCH_SUCCESS",
                applications: null,
                unknownApplicationIds: null,
                isHydrated: true,
              };
              obj8.applications = body;
              obj8.unknownApplicationIds = closure_132_6;
              let dispatchResult1 = obj9.dispatch(obj8);
              let settleResult2 = closure_133_0.settle(closure_132_1);
              constants = 1;
            }
          }
        } else if (4 === tmp5) {
          constants = 1;
          closure_0.return();
          throw fetchingApplication;
        } else {
          constants = 1;
          closure_2.return();
          throw fetchingApplication;
        }
        constants = 0;
        if (sessionGeneration === closure_133_0.sessionGeneration) {
          closure_133_0.isBatchInFlight = false;
          let otherFetchIds6 = closure_133_0.otherFetchIds;
          let clearResult4 = otherFetchIds6.clear();
          let scheduleBatchResult4 = closure_133_0.scheduleBatch();
        }
      }
      constants = 0;
      if (sessionGeneration === closure_133_0.sessionGeneration) {
        closure_133_0.isBatchInFlight = false;
        let otherFetchIds3 = closure_133_0.otherFetchIds;
        let clearResult5 = otherFetchIds3.clear();
        let scheduleBatchResult5 = closure_133_0.scheduleBatch();
      }
      c9 = 3;
      return { value: "IconComponent", done: "IconComponent" };
    }
  }
});
let Dispatcher = Dispatcher_mod;
const subscription = Dispatcher.subscribe("APPLICATION_FETCH", (applicationId) => {
  items = [applicationId.applicationId];
  return obj4.noteFetch(items);
});
let Dispatcher = Dispatcher_mod;
const subscription1 = Dispatcher.subscribe("APPLICATIONS_FETCH", (applicationIds) =>
  obj4.noteFetch(applicationIds.applicationIds),
);
initialize = fn(504);
let closure_16 = initialize.createFetchStore(ApplicationStore, {
  getQueryId(arg0) {
    let APPLICATIONSResult = null;
    if (null != arg0) {
      let isMatch = /^[1-9][0-9]{0,18}$/.test(arg0);
      if (isMatch) {
        let tmp3 = arg0.length < 19;
        if (!tmp3) {
          tmp3 = arg0 <= c14;
        }
        isMatch = tmp3;
      }
      APPLICATIONSResult = null;
      if (isMatch) {
        APPLICATIONSResult = QueryIds.APPLICATIONS(arg0);
      }
      const obj = /^[1-9][0-9]{0,18}$/;
    }
    return APPLICATIONSResult;
  },
  get(application_id) {
    if (null == application_id) {
      return null;
    } else if (ApplicationStore.isHydrated(application_id)) {
      let application = ApplicationStore.getApplication(application_id);
      if (application == null) {
        application = null;
      }
      let NO_DATA = application;
    } else {
      NO_DATA = null;
      if (obj4.isNotFound(application_id)) {
        NO_DATA = obj4(504).NO_DATA;
      }
    }
  },
  load(arg0) {
    if (null != arg0) {
      let loadResult = obj4.load(arg0);
    } else {
      loadResult = Promise.resolve();
    }
    return loadResult;
  },
  getIsLoading(application_id) {
    let result = null != application_id;
    if (result) {
      result = ApplicationStore.isFetchingApplication(application_id);
    }
    return result;
  },
  retryConfig: {
    retryableErrors() {
      return false;
    },
  },
  failureStaleAfter: 60,
});
const map1 = new Map();
let Dispatcher = Dispatcher_mod;
const subscription2 = Dispatcher.subscribe("LOGOUT", () => {
  obj4.reset();
  const item = Array.from(map1.values()).forEach((finish) => finish.finish());
});
({
  refetch: useApplication.refetch,
  fetchMany: useApplication.fetchMany,
  refetchMany: useApplication.refetchMany,
} = fetchStore);
const size = fn(2);
let result = size.fileFinishedImporting("modules/applications/ApplicationActionCreators.tsx");

export default obj;
export { fetchApplication };
export { useApplication };
export function useApplicationWithLoggedOutContext(arg0) {
  resolve = arg0;
  const tmp = typeof undefined === "object" ? closure_16 : fetchStore(arg0, undefined);
  const data = tmp.data;
  const error = tmp.error;
  const obj = { app: null, isLoading: tmp.isLoading, error };
  items = [ApplicationDirectoryApplicationsStore];
  const items1 = [arg0, data];
  obj.app = resolve(504).useStateFromStores(
    items,
    () => {
      if (null == data) {
        const application = ApplicationDirectoryApplicationsStore.getApplication(closure_0);
        if (null != application) {
          return ApplicationRecord.createFromServer(application);
        }
      }
      return data;
    },
    items1,
  );
  return obj;
}
