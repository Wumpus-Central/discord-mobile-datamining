// discord_app/modules/conjure/app_build_request/conjureAppBuildProgress.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import util from "../../../intl/index.native.tsx";
import _modDef4451 from "../intl/ConjureUntranslated.messages.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function notify() {
  for (const item10005 of set) {
    let item10005Result = item10005();
    continue;
  }
}
function clearRun(callerProjectId) {
  value = map.get(callerProjectId);
  if (null != value) {
    const _clearTimeout = clearTimeout;
    clearTimeout(value.timer);
    map.delete(callerProjectId);
    notify();
  }
}
function runAutoPublish() {
  const self = this;
  const apply = closure_12.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_12 = async function _runAutoPublish(arg0) {
  let publishInFlight = arg0;
  c9 = 0;
  c10 = 0;
  c8 = 0;
  return (async (arg0) => {
    if (c10 === 2) {
      c10 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      while (true) {
        c10 = 2;
        let tmp4 = c9;
        if (0 === c9) {
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c10 = 3;
            let obj3 = { value, done: true };
            return obj3;
          } else {
            map = tmp;
            closure_5 = tmp4;
            closure_133_0 = publishInFlight;
            closure_133_1 = undefined;
            closure_133_2 = undefined;
            closure_133_3 = undefined;
            closure_133_4 = undefined;
            closure_133_5 = undefined;
            if (!publishInFlight.publishInFlight) {
              let targets = publishInFlight.targets;
              let found = targets.filter((projectId) => {
                published = published.published;
                const hasItem = published.has(projectId.projectId);
                let tmp3 = !hasItem;
                if (!hasItem) {
                  let hasItem1 = null == tmp.publishProjectIds;
                  if (!hasItem1) {
                    const publishProjectIds = tmp.publishProjectIds;
                    hasItem1 = publishProjectIds.has(projectId.projectId);
                  }
                  tmp3 = hasItem1;
                }
                return tmp3;
              });
              if (0 !== found.length) {
                publishInFlight.publishInFlight = true;
                publishInFlight.phase = "publishing";
                let tmp82 = (function resetRunTimer(timer, arg1) {
                  clearTimeout(timer.timer);
                  timer.timer = setTimeout(() => {
                    const callerProjectId = timer.callerProjectId;
                    value = map.get(callerProjectId);
                    if (null != value) {
                      const _clearTimeout = clearTimeout;
                      clearTimeout(value.timer);
                      map.delete(callerProjectId);
                      closure_2_9();
                    }
                  }, 360000);
                })(publishInFlight, 360000);
                let tmp84 = notify();
                c8 = 1;
                let _Promise = Promise;
                c9 = 2;
                c10 = 1;
                let obj4 = {
                  value: Promise.all(
                    found.map(
                      (() => {
                        closure_0 = closure_1_4(function* (arg0) {
                          const obj5 = { targetId: closure_0.projectId };
                          yield closure_0(closure_2_2[3]).publishConjureProjectOnSocket(
                            closure_0.projectId,
                            closure_0.callerProjectId,
                          );
                          obj5.outcome = value;
                          return obj5;
                        });
                        return function () {
                          const self = this;
                          const apply = closure_0.apply;
                          if (typeof apply === "unknown") {
                            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                          } else {
                            applyArgumentsResult = apply(self, arguments);
                          }
                          return applyArgumentsResult;
                        };
                      })(),
                    ),
                  ),
                  done: false,
                };
                return obj4;
              } else if (publishInFlight.callerSettledAfterBuild) {
                let tmp81 = clearRun(publishInFlight.callerProjectId);
              } else {
                publishInFlight.phase = "connecting";
                let tmp79 = notify();
              }
            }
          }
        } else if (1 === tmp4) {
          c8 = 0;
          if (closure_134_6.get(closure_133_0.callerProjectId) !== closure_133_0) {
            c10 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          } else {
            closure_133_0.publishInFlight = false;
            closure_133_0.phase = "publish_failed";
            let tmp77 = closure_134_9();
            c10 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else if (2 === tmp4) {
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 0;
            c10 = 3;
            let obj = { value, done: true };
            return obj;
          } else {
            closure_133_1 = value;
            c8 = 0;
            if (closure_134_6.get(closure_133_0.callerProjectId) === closure_133_0) {
              closure_133_0.publishInFlight = false;
              let found1 = closure_133_1.filter((outcome) => "pending" === outcome.outcome);
              closure_133_2 = found1.map((targetId) => targetId.targetId);
              closure_2 = closure_133_1;
              closure_1 = closure_133_1[Symbol.iterator]();
              while (closure_1 !== undefined) {
                c8 = 2;
                closure_133_3 = tmp13;
                let tmp16 = "published" !== closure_133_3.outcome;
                if (tmp16) {
                  tmp16 = "not_deployed" !== closure_133_3.outcome;
                }
                if (!tmp16) {
                  let published = closure_133_0.published;
                  let addResult = published.add(closure_133_3.targetId);
                  let resettledWhilePublishing = closure_133_0.resettledWhilePublishing;
                  let deleteResult = resettledWhilePublishing.delete(closure_133_3.targetId);
                }
                c8 = 0;
                continue;
              }
              if (closure_133_2.length > 0) {
                closure_133_4 = [];
                closure_4 = closure_133_2;
                closure_3 = closure_133_2[Symbol.iterator]();
                while (closure_3 !== undefined) {
                  c8 = 3;
                  closure_133_5 = tmp44;
                  let resettledWhilePublishing2 = closure_133_0.resettledWhilePublishing;
                  if (!resettledWhilePublishing2.delete(closure_133_5)) {
                    let arr = closure_133_4.push(closure_133_5);
                    let built = closure_133_0.built;
                    let deleteResult1 = built.delete(closure_133_5);
                  }
                  c8 = 0;
                  continue;
                }
                if (0 === closure_133_4.length) {
                  let tmp66 = closure_134_11(closure_133_0);
                } else {
                  closure_133_0.phase = "updating";
                  let tmp61 = closure_134_9();
                }
                c10 = 3;
              } else if (closure_133_1.some((outcome) => "failed" === outcome.outcome)) {
                closure_133_0.phase = "publish_failed";
                let tmp38 = closure_134_9();
                c10 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              } else if (!closure_133_0.callerSettledAfterBuild) {
                closure_133_0.phase = "connecting";
                let tmp31 = closure_134_9();
              }
            }
            let tmp34 = closure_134_10(closure_133_0.callerProjectId);
          }
        } else if (3 === tmp4) {
          c8 = 0;
          closure_1.return();
          throw closure_1_7;
        } else {
          c8 = 0;
          closure_3.return();
          throw closure_1_7;
        }
        c10 = 3;
      }
    }
  })();
};
function markTargetBuilt(built, projectId) {
  built = built.built;
  if (built.has(projectId)) {
    if (built.publishInFlight) {
      const resettledWhilePublishing = built.resettledWhilePublishing;
      resettledWhilePublishing.add(projectId);
    }
  } else {
    const built2 = built.built;
    built2.add(projectId);
    if (built.built.size >= built.targets.length) {
      if (built.publishAfterUpdate) {
        runAutoPublish(built);
      } else {
        built.phase = "connecting";
        notify();
      }
    }
  }
}
function handleTargetSettled(projectId) {
  projectId = projectId.projectId;
  if (null != projectId) {
    let nonce = null;
    if (typeof projectId.nonce === "number") {
      nonce = projectId.nonce;
    }
    items = [];
    HermesBuiltin.arraySpread(map.values(), 0);
    const iter = items[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp8 = nextResult;
      if (nextResult.callerProjectId !== projectId) {
        let targets = tmp8.targets;
        if (targets.some((projectId) => projectId.projectId === projectId)) {
          let tmp16 = null != nonce;
          if (tmp16) {
            tmp16 = nonce < tmp8.startedAt;
          }
          if (!tmp16) {
            let tmp20 = markTargetBuilt(tmp8, projectId);
          }
        }
      } else if ("connecting" === tmp8.phase) {
        let tmp14 = clearRun(tmp8.callerProjectId);
      } else if ("publishing" === tmp8.phase) {
        tmp8.callerSettledAfterBuild = true;
      }
      continue;
    }
  }
}
let map = new Map();
let set = new Set();
let c8 = false;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/app_build_request/conjureAppBuildProgress.tsx");

export function startConjureAppBuildProgress(set, mapped, publishProjectIds) {
  closure_0 = set;
  publishProjectIds = publishProjectIds.publishProjectIds;
  if (0 !== mapped.length) {
    if (!c8) {
      c8 = true;
      const subscription = DispatcherDefault.subscribe("CONJURE_TURN_SETTLED", handleTargetSettled);
      const subscription1 = DispatcherDefault.subscribe("CONJURE_TURN_NOTIFICATION", handleTargetSettled);
      const subscription2 = DispatcherDefault.subscribe("CONJURE_CHAT_TURN_FINISHED", handleTargetSettled);
    }
    value = map.get(set);
    if (null != value) {
      let _clearTimeout = clearTimeout;
      clearTimeout(value.timer);
      map.delete(set);
      notify();
    }
    const obj5 = {
      callerProjectId: set,
      targets: mapped,
      publishAfterUpdate: tmp,
      publishProjectIds: null,
      startedAt: null,
      built: null,
      published: null,
      resettledWhilePublishing: null,
      phase: "updating",
      publishInFlight: false,
      callerSettledAfterBuild: false,
      timer: null,
    };
    if (publishProjectIds == null) {
      publishProjectIds = null;
    }
    obj5.publishProjectIds = publishProjectIds;
    const _Date = Date;
    obj5.startedAt = Date.now();
    const _Set = Set;
    set = new Set();
    obj5.built = set;
    const _Set2 = Set;
    const set1 = new Set();
    obj5.published = set1;
    const _Set3 = Set;
    const set2 = new Set();
    obj5.resettledWhilePublishing = set2;
    const _setTimeout = setTimeout;
    obj5.timer = setTimeout(() => {
      value = map.get(closure_0);
      if (null != value) {
        const _clearTimeout = clearTimeout;
        clearTimeout(value.timer);
        map.delete(closure_0);
        notify();
      }
    }, 600000);
    const result = map.set(set, obj5);
    notify();
  }
}
export function dismissConjureAppBuildProgress(projectId) {
  value = map.get(projectId);
  if (null != value) {
    const _clearTimeout = clearTimeout;
    clearTimeout(value.timer);
    map.delete(projectId);
    notify();
  }
}
export function getConjureAppBuildProgress(arg0) {
  value = map.get(arg0);
  let tmp2 = null;
  if (null != value) {
    const obj = { phase: null, targetNames: null };
    ({ phase: obj.phase, targets } = value);
    obj.targetNames = targets.map((name) => name.name);
    tmp2 = obj;
  }
  return tmp2;
}
export function formatConjureAppBuildProgress(conjureAppBuildProgress) {
  const targetNames = conjureAppBuildProgress.targetNames;
  const joined = targetNames.join(", ");
  const phase = conjureAppBuildProgress.phase;
  if ("updating" === phase) {
    const intl4 = util.intl;
    const obj2 = { names: joined };
    return intl4.formatToPlainString(_modDef4451.OMUkXO, obj2);
  } else if ("publishing" === phase) {
    const intl3 = util.intl;
    const obj3 = { names: joined };
    return intl3.formatToPlainString(_modDef4451.sKTdqC, obj3);
  } else if ("connecting" === phase) {
    const intl2 = util.intl;
    return intl2.string(_modDef4451.DP2PAp);
  } else if ("publish_failed" === phase) {
    const intl = util.intl;
    const obj = { names: joined };
    return intl.formatToPlainString(_modDef4451.lIpyky, obj);
  }
}
export function useConjureAppBuildProgress(projectId) {
  closure_0 = projectId;
  const tmp = _slicedToArray(
    noop.useState(() => {
      value = map.get(closure_0);
      let tmp2 = null;
      if (null != value) {
        const obj = { phase: null, targetNames: null };
        ({ phase: obj.phase, targets } = value);
        obj.targetNames = targets.map((name) => name.name);
        tmp2 = obj;
      }
      return tmp2;
    }),
    2,
  );
  closure_1 = tmp[1];
  items = [projectId];
  const effect = noop.useEffect(() => {
    function sync() {
      value = map.get(sync);
      let tmp3 = null;
      if (null != value) {
        const obj = { phase: null, targetNames: null };
        ({ phase: obj.phase, targets } = value);
        obj.targetNames = targets.map((name) => name.name);
        tmp3 = obj;
      }
      closure_1_1(tmp3);
    }
    value = map.get(sync);
    let tmp3 = null;
    if (null != value) {
      let obj = { phase: null, targetNames: null };
      ({ phase: obj.phase, targets } = value);
      obj.targetNames = targets.map((name) => name.name);
      tmp3 = obj;
    }
    closure_1(tmp3);
    set.add(sync);
    return () => {
      set.delete(sync);
    };
  }, items);
  return tmp[0];
}
