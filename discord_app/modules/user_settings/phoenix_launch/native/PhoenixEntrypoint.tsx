// discord_app/modules/user_settings/phoenix_launch/native/PhoenixEntrypoint.tsx
import useIsStaffOrDeveloperSettingPredicate from "../../dev_tools/native/useIsStaffOrDeveloperSettingPredicate.tsx";
import PhoenixLaunchState from "PhoenixLaunchState.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import DeveloperExperimentStore from "../../../../stores/DeveloperExperimentStore.tsx";

require = fn;
function shouldTrackSwitchExposure(arg0, isStaffOrDeveloper) {
  let isInstalled = arg0;
  if (arg0) {
    isInstalled = !isStaffOrDeveloper.isStaffOrDeveloper;
  }
  if (isInstalled) {
    isInstalled = isStaffOrDeveloper.isInstalled;
  }
  if (isInstalled) {
    isInstalled = !isStaffOrDeveloper.isRolloutForced;
  }
  return isInstalled;
}
function isEntrypointVisible(isRolloutForced, arg1) {
  isRolloutForced = isRolloutForced.isRolloutForced;
  let isInstalled = !isRolloutForced;
  if (!isRolloutForced) {
    isInstalled = isRolloutForced.isInstalled;
  }
  if (isInstalled) {
    isInstalled = isRolloutForced.isStaffOrDeveloper || arg1;
    const tmp = isRolloutForced.isStaffOrDeveloper || arg1;
  }
  return isInstalled;
}
let closure_7 = async function _getIsPhoenixEntrypointVisible(arg0) {
  if (c6 === 2) {
    c6 = 3;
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
          closure_4 = tmp5;
          closure_3 = tmp2;
          closure_131_1 = undefined;
          closure_131_0 = closure_0;
          let flag = closure_1;
          if (closure_1 === undefined) {
            flag = false;
          }
          closure_131_1 = flag;
          closure_131_2 = undefined;
          c5 = 1;
          c6 = 1;
          return { value: "formatToPlainString", done: true };
        }
      } else if (1 === tmp5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          const obj6 = { isStaffOrDeveloper: closure_132_4.isDeveloper };
          c5 = 2;
          c6 = 1;
          const obj7 = { value: closure_132_0(closure_132_2[3]).getPhoenixInstallState(), done: false };
          return obj7;
        }
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 3;
        const obj8 = { value, done: true };
        return obj8;
      } else {
        const merged = Object.assign(value);
        closure_131_2 = obj6;
        const obj10 = { location: closure_131_0 };
        const obj11 = { autoTrackExposure: closure_132_5(closure_131_1, closure_131_2) };
        c6 = 3;
        const obj = {
          value: closure_132_6(closure_131_2, closure_132_1(closure_132_2[4]).getConfig(obj10, obj11).enabled),
          done: true,
        };
        return obj;
      }
    } catch (tmp11) {
      c6 = tmp;
      throw tmp11;
    }
  }
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/native/PhoenixEntrypoint.tsx");

export function useIsPhoenixEntrypointVisible(PhoenixSetting, arg1) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  let enabled = useIsStaffOrDeveloperSettingPredicate.useStaffOrDeveloperSettingPredicate();
  const isPhoenixInstalled = PhoenixLaunchState.useIsPhoenixInstalled();
  const isPhoenixRolloutForced = PhoenixLaunchState.useIsPhoenixRolloutForced();
  if (flag) {
    flag = !enabled;
  }
  if (flag) {
    flag = isPhoenixInstalled;
  }
  if (flag) {
    flag = !isPhoenixRolloutForced;
  }
  let tmp3 = !isPhoenixRolloutForced;
  if (!isPhoenixRolloutForced) {
    tmp3 = isPhoenixInstalled;
  }
  if (tmp3) {
    if (!enabled) {
      enabled = obj4.useConfig(obj5, { autoTrackExposure: flag }).enabled;
    }
    tmp3 = enabled;
  }
  return tmp3;
}
export function getIsPhoenixEntrypointVisible() {
  const self = this;
  const apply = closure_7.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
