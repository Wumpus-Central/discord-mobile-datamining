// discord_app/modules/user_settings/phoenix_launch/native/PhoenixRolloutManager.tsx
import LoggerDefault from "../../../debug/Logger.tsx";
import PhoenixLaunchState from "PhoenixLaunchState.tsx";
import LaunchClient from "../LaunchClient.tsx";
import PhoenixRolloutExperiment from "../PhoenixRolloutExperiment.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import MultiAccountStore from "../../../multi_account/MultiAccountStore.tsx";
import AuthenticationStore from "../../../../stores/AuthenticationStore.tsx";
import AutomaticLifecycleManager from "../../../../lib/AutomaticLifecycleManager.tsx";

const PhoenixRolloutExperimentDefault = PhoenixRolloutExperiment;

require = fn;
function withTimeout() {
  const self = this;
  const apply = closure_10.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_10 = async function _withTimeout(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp5 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: "JSON" };
    }
  } else {
    try {
      c6 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_2 = tmp6;
          closure_130_0 = closure_1;
          closure_130_1 = undefined;
          const promise = new Promise((arg0, arg1) => {
            closure_0 = arg1;
            const timeout = setTimeout(() => {
              const error = new Error("" + closure_2_0 + " timed out");
              return closure_0(error);
            }, 5000);
          });
          c5 = 1;
          items = [closure_0, promise];
          c3 = 2;
          c6 = 1;
          const obj4 = { value: Promise.race(items), done: false };
          return obj4;
        }
      } else if (1 === tmp6) {
        c5 = 0;
        const _clearTimeout3 = clearTimeout;
        clearTimeout(closure_130_1);
        throw closure_4;
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 0;
        const _clearTimeout2 = clearTimeout;
        clearTimeout(closure_130_1);
        c6 = 3;
        const obj5 = { value, done: true };
        return obj5;
      } else {
        c5 = 0;
        const _clearTimeout = clearTimeout;
        clearTimeout(closure_130_1);
        c6 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp24) {
      closure_4 = tmp24;
      if (tmp3 === c5) {
        c6 = tmp2;
        throw tmp24;
      } else {
        c3 = tmp;
      }
    }
  }
};
function refreshAfterFailure() {
  const self = this;
  const apply = closure_12.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_12 = async function _refreshAfterFailure() {
  closure_1 = tmp3;
  await withTimeout(PhoenixLaunchState.refreshPhoenixLaunchState(), "getState");
  if (1 === tmp7) {
    c3 = 0;
    closure_128_0 = closure_2;
    closure_129_6.error("Unable to refresh the launch state", closure_128_0);
    c5 = 3;
  } else if (arg0 === 1) {
    c5 = 3;
    throw value;
  } else if (arg0 !== 2) {
    c3 = 0;
  }
  return value;
};
function isCurrentUser(shouldShowWishlistTab) {
  return AuthenticationStore.getId() === shouldShowWishlistTab;
}
function trackClientStarted(id, arg1) {
  LEGACY = arg1;
  if (arg1 == null) {
    LEGACY = LaunchClient.LaunchClient.LEGACY;
  }
  let tmp3 = LEGACY === LEGACY;
  if (tmp3) {
    tmp3 = PhoenixRolloutExperiment.getPhoenixRolloutConfig(id, PhoenixRolloutManager).forcedClient === arg1;
  }
  if (tmp3) {
    const config = PhoenixRolloutExperimentDefault.getConfig({ location: "client_started" });
    closure_0 = id;
    const users = MultiAccountStore.getUsers();
    if (users.every((id) => id.id === closure_0)) {
      const config1 = PhoenixRolloutExperimentDefault.getConfig({ location: "client_started_single_account" });
      const tmp7Result = PhoenixRolloutExperimentDefault;
    }
  }
}
let closure_15 = async function _applyReevaluation(arg0, arg1) {
  let version = arg0;
  closure_1 = arg1;
  c4 = 0;
  c5 = 0;
  return (async (arg0, value) => {
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp5 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "JSON" };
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
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_3 = tmp2;
            closure_2 = tmp3;
            closure_130_0 = version;
            closure_130_1 = closure_1;
            if (null != closure_1) {
              if (closure_1 > version.version) {
                c4 = 1;
                c5 = 1;
                const obj4 = {
                  value: withTimeout(PhoenixLaunchState.resetPhoenixRollout(closure_1), "resetRollout"),
                  done: false,
                };
                return obj4;
              }
            }
            c5 = 3;
          }
        } else if (1 === tmp6) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 !== 2) {
            if (value) {
              const obj6 = { ownerId: null, client: null, version: closure_130_1 };
            } else {
              closure_131_6.error("The rollout reset was not stored");
              c4 = 2;
              c5 = 1;
              const obj7 = { value: closure_131_11(), done: false };
              return obj7;
            }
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
        const obj8 = { value, done: true };
        return obj8;
      } catch (tmp20) {
        c5 = tmp;
        throw tmp20;
      }
    }
  })();
};
let closure_16 = async function _applyPhoenixRollout(arg0) {
  if (1 === tmp5) {
    if (arg0 === 1) {
      c4 = 3;
      throw value;
    } else if (arg0 === 2) {
      c4 = 3;
      return { value, done: true };
    } else if (closure_130_13(closure_129_0)) {
      c3 = 2;
      c4 = 1;
      return {
        value: closure_130_9(closure_130_0(closure_130_2[5]).refreshPhoenixLaunchState(), "getState"),
        done: false,
      };
    }
  } else if (2 === tmp5) {
    if (arg0 === 1) {
      c4 = 3;
      throw value;
    } else if (arg0 === 2) {
      c4 = 3;
      return { value, done: true };
    } else {
      closure_129_3 = value;
      if (null != closure_129_3) {
        if (closure_129_3.hasPhoenix) {
          if (closure_130_13(closure_129_0)) {
            closure_130_14(closure_129_0, closure_129_1);
            c3 = 3;
            c4 = 1;
            return {
              value: (function applyReevaluation() {
                const self = this;
                const apply = closure_1_15.apply;
                if (typeof apply === "unknown") {
                  let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                } else {
                  applyArgumentsResult = apply(self, arguments);
                }
                return applyArgumentsResult;
              })(closure_129_3.rollout, closure_129_2),
              done: false,
            };
          }
        }
      }
    }
  } else if (3 === tmp5) {
    if (arg0 === 1) {
      c4 = 3;
      throw value;
    } else if (arg0 === 2) {
      c4 = 3;
      return { value, done: true };
    } else {
      closure_129_4 = value;
      if (closure_130_13(closure_129_0)) {
        if (closure_129_4.ownerId === closure_129_0) {
          if (closure_129_4.client === closure_129_1) {
            c4 = 3;
            return { value: "JSON", done: "JSON" };
          }
        } else if (null != closure_129_4.ownerId) {
          if (
            !(function hasOwnerLeft(ownerId, arg1) {
              closure_0 = ownerId;
              closure_1 = arg1;
              users = users.getUsers();
              let someResult = users.some((id) => id.id === closure_1);
              if (someResult) {
                const validUsers = users.getValidUsers();
                someResult = !validUsers.some((id) => id.id === closure_0);
              }
              return someResult;
            })(closure_129_4.ownerId, closure_129_0)
          ) {
            c4 = 3;
            return { value: "JSON", done: "JSON" };
          }
        }
        let tmp25 = null;
        if (null != closure_129_1) {
          tmp25 = null;
          if (closure_129_1 !== closure_129_3.client) {
            tmp25 = closure_129_1;
          }
        }
        closure_129_5 = tmp25;
        c3 = 4;
        c4 = 1;
        return {
          value: closure_130_9(
            closure_130_0(closure_130_2[5]).storePhoenixRollout(closure_129_0, closure_129_1, closure_129_5),
            "setRollout",
          ),
          done: false,
        };
      }
    }
  } else if (4 === tmp5) {
    if (arg0 === 1) {
      c4 = 3;
      throw value;
    } else if (arg0 === 2) {
      c4 = 3;
      return { value, done: true };
    } else if (!value) {
      closure_130_6.error("The rollout owner was not stored");
      c3 = 5;
      c4 = 1;
      return { value: closure_130_11(), done: false };
    }
  } else if (arg0 === 1) {
    c4 = 3;
    throw value;
  } else if (arg0 === 2) {
    c4 = 3;
    return { value, done: true };
  }
  await "JSON";
  closure_2 = tmp2;
  ({ userId: closure_129_0, forcedClient: closure_129_1, v: closure_129_2 } = closure_0);
  return "formatToPlainString";
};
let closure_18 = async function _applyAfter() {
  closure_1 = arg1;
  c6 = 0;
  c7 = 0;
  c5 = 0;
  return (async (arg0, value) => {
    closure_3 = tmp3;
    closure_2 = tmp5;
    closure_130_0 = closure_1;
    await value;
    await (function applyPhoenixRollout() {
      const self = this;
      const apply = closure_1_16.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    })(closure_130_0);
    closure_130_1 = closure_4;
    closure_131_6.error("Unable to apply the Phoenix rollout", closure_130_1);
    await closure_131_11();
    if (3 === tmp8) {
      if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c7 = 3;
        return { value, done: true };
      } else {
        c7 = 3;
      }
    } else if (arg0 === 1) {
      c7 = 3;
      throw value;
    } else if (arg0 !== 2) {
      c5 = 0;
    }
    return value;
  })();
};
function enqueuePhoenixRollout() {
  try {
    const id = AuthenticationStore.getId();
    if (null != id) {
      if ("" !== tmp3) {
        const obj = { userId: tmp3 };
        const merged = Object.assign(PhoenixRolloutExperiment.getPhoenixRolloutConfig(tmp3, PhoenixRolloutManager));
        closure_17 = (function applyAfter() {
          const self = this;
          const apply = closure_1_18.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        })(closure_17, obj);
        return closure_17;
      }
    }
    return closure_17;
  } catch (tmp13) {
    logger.error("Unable to read the Phoenix rollout", tmp13);
  }
}
const logger = new LoggerDefault("PhoenixRolloutManager");
const PhoenixRolloutManager = "PhoenixRolloutManager";
let LEGACY = fn(17765).LaunchClient.LEGACY;
let closure_17 = Promise.resolve();
class PhoenixRolloutManager extends tmp3 {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    applyArgumentsResult.actions = { POST_CONNECTION_OPEN: applyArgumentsResult.handlePostConnectionOpen };
    return applyArgumentsResult;
  }
}
PhoenixRolloutManager.prototype["handlePostConnectionOpen"] = function handlePostConnectionOpen() {
  return enqueuePhoenixRollout();
};
const phoenixRolloutManager = new PhoenixRolloutManager();
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/native/PhoenixRolloutManager.tsx");

export default phoenixRolloutManager;
