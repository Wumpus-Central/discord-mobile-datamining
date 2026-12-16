// discord_app/modules/build_overrides/native/BuildOverrideUtils.tsx
import BuildOverrideUtils from "../BuildOverrideUtils.tsx";
import actions_AlertActionCreatorsDefault from "../../../actions/native/AlertActionCreators.tsx";
import getRequestFailureMessageDefault from "../../network/getRequestFailureMessage.tsx";
import BundleUpdaterDefault from "../../../lib/native/BundleUpdater.tsx";
import ApplyBuildOverrideUtils from "../ApplyBuildOverrideUtils.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import BuildOverrideStore from "../BuildOverrideStore.tsx";

require = fn;
function showRequestFailure(title, arg1) {
  const tmp3 = getRequestFailureMessageDefault(arg1);
  let flag = null != tmp3;
  if (flag) {
    const obj = { title, body: tmp3, isDismissable: true };
    actions_AlertActionCreatorsDefault.show(obj);
    flag = true;
    const tmpResult = actions_AlertActionCreatorsDefault;
  }
  return flag;
}
function setBuildOverrideForBranch(id) {
  setBuildOverride({ type: "branch", id });
}
function setBuildOverride() {
  const self = this;
  const apply = closure_9.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_9 = async function _setBuildOverride(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp5 === 3) {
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
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          closure_2 = tmp3;
          closure_1 = tmp2;
          closure_129_0 = closure_0;
          closure_129_1 = undefined;
          const obj7 = {};
          obj7[str] = closure_0;
          c3 = 1;
          c4 = 1;
          const obj8 = { value: ApplyBuildOverrideUtils.applyStaffBuildOverride(obj7), done: false };
          return obj8;
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj9 = { value, done: true };
        return obj9;
      } else {
        closure_129_1 = value;
        if (200 === closure_129_1.status) {
          const result = closure_130_0(closure_130_2[6]).recordDeviceBuildOverride(closure_129_0);
          const obj = closure_130_0(closure_130_2[6]);
        }
        if (closure_130_6("Override Error", closure_129_1)) {
          c4 = 3;
        } else if (400 === closure_129_1.status) {
          const obj10 = { title: "Override Error", body: closure_129_1.body[closure_130_5], isDismissable: true };
          closure_130_1(closure_130_2[4]).show(obj10);
          const obj2 = closure_130_1(closure_130_2[4]);
        }
        const result1 = closure_130_1(closure_130_2[7]).checkForUpdateAndReload();
        const obj4 = closure_130_1(closure_130_2[7]);
      }
    } catch (tmp34) {
      c4 = tmp;
      throw tmp34;
    }
  }
};
function clearBuildOverride() {
  const self = this;
  const apply = closure_11.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_11 = async function _clearBuildOverride() {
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
          closure_1 = tmp3;
          closure_0 = tmp7;
          closure_128_0 = undefined;
          c3 = 1;
          c4 = 2;
          c5 = 1;
          const obj6 = { value: ApplyBuildOverrideUtils.clearBuildOverride(), done: false };
          return obj6;
        }
      } else if (1 === tmp7) {
        c3 = 0;
        closure_128_1 = closure_2;
        closure_129_6("Clear Override Error", closure_2);
        throw closure_128_1;
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 0;
        c5 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } else {
        closure_128_0 = value;
        c3 = 0;
        if (400 !== closure_128_0.status) {
          const result = closure_129_1(closure_129_2[7]).checkForUpdateAndReload();
          const obj3 = closure_129_1(closure_129_2[7]);
        } else {
          const obj8 = { title: "Clear Override Error", body: closure_128_0.body, isDismissable: true };
          closure_129_1(closure_129_2[4]).show(obj8);
          const obj = closure_129_1(closure_129_2[4]);
        }
        c5 = 3;
      }
    } catch (tmp27) {
      closure_2 = tmp27;
      if (tmp4 === c3) {
        c5 = tmp2;
        throw tmp27;
      } else {
        c4 = tmp;
      }
    }
  }
};
let closure_12 = async function _toggleOverride(arg0) {
  if (c4 === 2) {
    c4 = 3;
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
    try {
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_2 = tmp4;
          c1 = 0;
          closure_129_0 = undefined;
          const overrides = currentBuildOverride.getCurrentBuildOverride().overrides;
          let id;
          if (overrides != null) {
            if (overrides[str] != null) {
              id = tmp19.id;
            }
          }
          const buildOverride = currentBuildOverride.getBuildOverride(closure_0);
          const override = buildOverride.override;
          let id1;
          if (override != null) {
            const targetBuildOverride = override.targetBuildOverride;
            if (targetBuildOverride != null) {
              if (targetBuildOverride[str] != null) {
                id1 = tmp24.id;
              }
            }
          }
          if (id === id1) {
            clearBuildOverride();
          } else if (null != buildOverride.payload) {
            if (obj10.isManualBuildOverrideLink(closure_0)) {
              if (null != id1) {
                setBuildOverrideForBranch(id1);
                c4 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
            }
            obj10 = BuildOverrideUtils;
            c3 = 1;
            c4 = 1;
            const obj5 = {
              value: ApplyBuildOverrideUtils.applyPublicBuildOverride(buildOverride.payload),
              done: false,
            };
            return obj5;
          }
          c4 = 3;
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj6 = { value, done: true };
        return obj6;
      } else {
        closure_129_0 = value;
        if (closure_130_6("Override Error", closure_129_0)) {
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } else if (400 === closure_129_0.status) {
          const obj7 = { title: "Override Error", body: closure_129_0.body[closure_130_5], isDismissable: true };
          closure_130_1(closure_130_2[4]).show(obj7);
          const obj = closure_130_1(closure_130_2[4]);
        }
      }
      const result = closure_130_1(closure_130_2[7]).checkForUpdateAndReload();
      const obj3 = closure_130_1(closure_130_2[7]);
    } catch (tmp30) {
      c4 = tmp;
      throw tmp30;
    }
  }
};
let closure_13 = async function _setBuildOverrideFromLink(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp5 === 3) {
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
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_2 = tmp3;
          closure_1 = tmp2;
          closure_129_0 = undefined;
          const overrides = currentBuildOverride.getCurrentBuildOverride().overrides;
          let id;
          if (overrides != null) {
            if (overrides[str] != null) {
              id = tmp21.id;
            }
          }
          const buildOverride = currentBuildOverride.getBuildOverride(closure_0);
          const override = buildOverride.override;
          let id1;
          if (override != null) {
            const targetBuildOverride = override.targetBuildOverride;
            if (targetBuildOverride != null) {
              if (targetBuildOverride[str] != null) {
                id1 = tmp26.id;
              }
            }
          }
          if (id !== id1) {
            if (null != buildOverride.payload) {
              c3 = 1;
              c4 = 1;
              const obj6 = {
                value: ApplyBuildOverrideUtils.applyPublicBuildOverride(buildOverride.payload),
                done: false,
              };
              return obj6;
            }
          }
          c4 = 3;
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } else {
        closure_129_0 = value;
        if (closure_130_6("Override Error", closure_129_0)) {
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } else if (400 === closure_129_0.status) {
          const obj8 = { title: "Override Error", body: closure_129_0.body[closure_130_5], isDismissable: true };
          closure_130_1(closure_130_2[4]).show(obj8);
          const obj = closure_130_1(closure_130_2[4]);
        }
      }
      const result = closure_130_1(closure_130_2[7]).checkForUpdateAndReload();
      const obj3 = closure_130_1(closure_130_2[7]);
    } catch (tmp29) {
      c4 = tmp;
      throw tmp29;
    }
  }
};
const PlatformUtils = fn(1382);
let str = "discord_ios";
if (PlatformUtils.isAndroid()) {
  str = "discord_android";
}
const size = fn(2);
let result = size.fileFinishedImporting("modules/build_overrides/native/BuildOverrideUtils.tsx");

export const DEVICE_FIELD = str;
export { setBuildOverrideForBranch };
export { setBuildOverride };
export function refreshBuildOverride() {
  const result = BundleUpdaterDefault.checkForUpdateAndReload();
}
export { clearBuildOverride };
export function toggleOverride() {
  const self = this;
  const apply = closure_12.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function setBuildOverrideFromLink() {
  const self = this;
  const apply = closure_13.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
