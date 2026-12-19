// discord_app/modules/user_settings/phoenix_launch/native/PhoenixLaunchState.tsx
import LoggerDefault from "../../../debug/Logger.tsx";
import NativePhoenixLaunchModuleDefault from "../../../../../discord_common/js/packages/rtn-codegen/js/NativePhoenixLaunchModule.tsx";
import LaunchClient2 from "../LaunchClient.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function beginOperation(launch) {
  dependencyMap[launch] = dependencyMap[launch] + 1;
  return dependencyMap[launch];
}
function isLatestOperation(arg0, arg1) {
  let tmp = null != arg1;
  if (tmp) {
    tmp = arg1 === dependencyMap[arg0];
  }
  return tmp;
}
function getPhoenixLaunchNativeState() {
  const self = this;
  const apply = closure_12.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_12 = async function _getPhoenixLaunchNativeState() {
  closure_1 = tmp5;
  closure_0 = tmp2;
  if (null == NativePhoenixLaunchModuleDefault) {
    return null;
  }
  await NativePhoenixLaunchModuleDefault.getState();
  closure_128_0 = value;
  const hasPhoenix = closure_128_0.hasPhoenix;
  const client = closure_128_0.client;
  const rolloutOwnerId = closure_128_0.rolloutOwnerId;
  const rolloutClient = closure_128_0.rolloutClient;
  const rolloutVersion = closure_128_0.rolloutVersion;
  let tmp7 = null;
  if ("" !== rolloutOwnerId) {
    tmp7 = rolloutOwnerId;
  }
  closure_128_6 = tmp7;
  const obj = { hasPhoenix, client: closure_129_0(closure_129_2[5]).toLaunchClient(client), rollout: null };
  const obj8 = { ownerId: closure_128_6, client: null, version: null };
  let toLaunchClientResult = null;
  if (null != closure_128_6) {
    toLaunchClientResult = null;
    if ("" !== rolloutClient) {
      toLaunchClientResult = closure_129_0(closure_129_2[5]).toLaunchClient(rolloutClient);
      closure_129_0(closure_129_2[5]);
    }
  }
  obj8.client = toLaunchClientResult;
  obj8.version = rolloutVersion;
  obj.rollout = obj8;
  return obj;
};
function refreshPhoenixLaunchState() {
  const self = this;
  const apply = closure_14.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_14 = async function _refreshPhoenixLaunchState() {
  closure_1 = tmp2;
  closure_0 = tmp3;
  closure_128_0 = beginOperation("launch");
  closure_128_1 = beginOperation("rollout");
  await getPhoenixLaunchNativeState();
  closure_128_2 = value;
  if (null != closure_128_2) {
    closure_129_0(closure_129_2[6]).batchUpdates(() => {
      let tmp3 = null != closure_1_0;
      if (tmp3) {
        tmp3 = tmp2 === closure_2_8.launch;
      }
      let tmp5 = null;
      if (tmp3) {
        const obj2 = { shouldLaunchPhoenix: closure_1_2.client === closure_0(c2[5]).LaunchClient.PHOENIX };
        tmp5 = obj2;
      }
      const merged = Object.assign(tmp5);
      let tmp11 = null != closure_1_1;
      if (tmp11) {
        tmp11 = tmp10 === closure_2_8.rollout;
      }
      let tmp13 = null;
      if (tmp11) {
        const obj3 = { isRolloutForced: closure_0(c2[7]).isRolloutForced(closure_1_2.rollout) };
        tmp13 = obj3;
        const obj4 = closure_0(c2[7]);
      }
      const merged1 = Object.assign(tmp13);
      return state.setState({ hasPhoenix: closure_1_2.hasPhoenix });
    });
    closure_129_0(closure_129_2[6]);
  }
  return closure_128_2;
};
let closure_15 = async function _readPhoenixLaunchState() {
  closure_1 = tmp3;
  await refreshPhoenixLaunchState();
  if (1 === tmp7) {
    c3 = 0;
    closure_128_0 = closure_2;
    closure_129_7 = null;
    closure_129_5.error("Failed to read the launch client", closure_128_0);
    c5 = 3;
  } else if (arg0 === 1) {
    c5 = 3;
    throw value;
  } else if (arg0 !== 2) {
    c3 = 0;
  }
  return value;
};
function loadPhoenixLaunchState() {
  if (closure_7 == null) {
    closure_7 = (function readPhoenixLaunchState() {
      const self = this;
      const apply = closure_1_15.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    })();
  }
  return closure_7;
}
let closure_17 = async function _getPhoenixInstallState() {
  closure_1 = tmp2;
  closure_0 = tmp3;
  await loadPhoenixLaunchState();
  state = closure_129_6.getState();
  return { isInstalled: state.hasPhoenix, isRolloutForced: state.isRolloutForced };
};
function storeLaunchClient() {
  const self = this;
  const apply = closure_19.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_19 = async function _storeLaunchClient() {
  closure_2 = tmp2;
  closure_1 = tmp3;
  closure_129_0 = closure_0;
  if (null == NativePhoenixLaunchModuleDefault) {
    return false;
  }
  closure_129_1 = beginOperation("launch");
  await NativePhoenixLaunchModuleDefault.setClient(closure_0);
  closure_129_2 = value;
  let tmp8 = closure_129_2;
  if (closure_129_2) {
    tmp8 = closure_130_10("launch", closure_129_1);
  }
  if (tmp8) {
    closure_130_0(closure_130_2[6]).batchUpdates(() =>
      state.setState({ shouldLaunchPhoenix: closure_1_0 === closure_0(closure_2[5]).LaunchClient.PHOENIX }),
    );
    closure_130_0(closure_130_2[6]);
  }
  return closure_129_2;
};
let closure_20 = async function _storePhoenixRollout(arg0) {
  if (c8 === 2) {
    c8 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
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
      c8 = 2;
      if (0 === c7) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          let obj3 = { value, done: true };
          return obj3;
        } else {
          state = tmp5;
          closure_5 = tmp2;
          closure_133_2 = undefined;
          closure_133_0 = closure_0;
          closure_133_1 = closure_1;
          let tmp28 = closure_2;
          if (closure_2 === undefined) {
            tmp28 = null;
          }
          closure_133_2 = tmp28;
          closure_133_3 = undefined;
          closure_133_4 = undefined;
          closure_133_5 = undefined;
          c7 = 1;
          c8 = 1;
          return { value: "formatToPlainString", done: true };
        }
      } else if (1 === tmp5) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else if (null == closure_134_1(closure_134_2[4])) {
          c8 = 3;
          return { value: false, done: true };
        } else {
          closure_133_3 = closure_134_9("rollout");
          let tmp15 = null;
          if (null != closure_133_2) {
            tmp15 = closure_134_9("launch");
          }
          closure_133_4 = tmp15;
          c3 = closure_133_1;
          if (closure_133_1 == null) {
            c3 = "";
          }
          c4 = closure_133_2;
          if (closure_133_2 == null) {
            c4 = "";
          }
          c7 = 2;
          c8 = 1;
          const obj6 = { value: closure_134_1(closure_134_2[4]).setRollout(closure_133_0, c3, c4), done: false };
          return obj6;
        }
      } else if (arg0 === 1) {
        c8 = 3;
        throw value;
      } else if (arg0 === 2) {
        c8 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } else {
        closure_133_5 = value;
        if (closure_133_5) {
          closure_134_0(closure_134_2[6]).batchUpdates(() => {
            let tmp3 = null != closure_1_3;
            if (tmp3) {
              tmp3 = tmp2 === c8.rollout;
            }
            let tmp5 = null;
            if (tmp3) {
              const obj = { isRolloutForced: null != closure_1_1 };
              tmp5 = obj;
            }
            const merged = Object.assign(tmp5);
            let tmp9 = null;
            if (null != closure_1_2) {
              let tmp11 = null != closure_1_4;
              if (tmp11) {
                tmp11 = tmp10 === c8.launch;
              }
              tmp9 = null;
              if (tmp11) {
                const obj3 = { shouldLaunchPhoenix: tmp8 === closure_0(closure_2[5]).LaunchClient.PHOENIX };
                tmp9 = obj3;
              }
            }
            const merged1 = Object.assign(tmp9);
            return state.setState({});
          });
          let obj = closure_134_0(closure_134_2[6]);
        }
        c8 = 3;
        const obj8 = { value: closure_133_5, done: true };
        return obj8;
      }
    } catch (tmp29) {
      c8 = tmp;
      throw tmp29;
    }
  }
};
let closure_21 = async function _resetPhoenixRollout() {
  closure_2 = tmp2;
  closure_1 = tmp3;
  if (null == NativePhoenixLaunchModuleDefault) {
    return false;
  }
  closure_129_0 = beginOperation("rollout");
  await NativePhoenixLaunchModuleDefault.resetRollout(closure_0);
  closure_129_1 = value;
  let tmp8 = closure_129_1;
  if (closure_129_1) {
    tmp8 = closure_130_10("rollout", closure_129_0);
  }
  if (tmp8) {
    closure_130_0(closure_130_2[6]).batchUpdates(() => state.setState({ isRolloutForced: false }));
    closure_130_0(closure_130_2[6]);
  }
  return closure_129_1;
};
let closure_22 = async function _setShouldLaunchPhoenix(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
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
      c6 = 2;
      if (0 === c5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_2 = tmp3;
          closure_1 = tmp7;
          c4 = 1;
          let tmp16 = storeLaunchClient;
          const LaunchClient = LaunchClient2.LaunchClient;
          if (closure_0) {
            let LEGACY = LaunchClient.PHOENIX;
          } else {
            LEGACY = LaunchClient.LEGACY;
          }
          tmp16 = tmp16(LEGACY);
          c5 = 2;
          c6 = 1;
        }
      } else {
        if (1 === tmp7) {
          c4 = 0;
          closure_129_0 = closure_3;
          closure_130_5.error("Failed to set the launch client", closure_129_0);
          c6 = 3;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 !== 2) {
          c4 = 0;
        }
        c4 = 0;
        c6 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp19) {
      closure_3 = tmp19;
      if (tmp4 === c4) {
        c6 = tmp2;
        throw tmp19;
      } else {
        c5 = tmp;
      }
    }
  }
};
let closure_5 = new LoggerDefault("PhoenixLaunchState");
const identity = fn(1261);
let closure_6 = identity.createWithEqualityFn(() => ({
  hasPhoenix: false,
  shouldLaunchPhoenix: false,
  isRolloutForced: false,
}));
let closure_7 = null;
const dependencyMap = { launch: 0, rollout: 0 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/native/PhoenixLaunchState.tsx");

export { getPhoenixLaunchNativeState };
export { refreshPhoenixLaunchState };
export function getPhoenixInstallState() {
  const self = this;
  const apply = closure_17.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function useIsPhoenixInstalled() {
  const effect = noop.useEffect(() => {
    if (closure_7 == null) {
      closure_7 = (function readPhoenixLaunchState() {
        const self = this;
        const apply = closure_1_15.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })();
    }
  }, []);
  return closure_6((hasPhoenix) => hasPhoenix.hasPhoenix);
}
export function useShouldLaunchPhoenix() {
  return closure_6((shouldLaunchPhoenix) => shouldLaunchPhoenix.shouldLaunchPhoenix);
}
export function useIsPhoenixRolloutForced() {
  const effect = noop.useEffect(() => {
    if (closure_7 == null) {
      closure_7 = (function readPhoenixLaunchState() {
        const self = this;
        const apply = closure_1_15.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })();
    }
  }, []);
  return closure_6((isRolloutForced) => isRolloutForced.isRolloutForced);
}
export { storeLaunchClient };
export function storePhoenixRollout() {
  const self = this;
  const apply = closure_20.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function resetPhoenixRollout() {
  const self = this;
  const apply = closure_21.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function setShouldLaunchPhoenix() {
  const self = this;
  const apply = closure_22.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
