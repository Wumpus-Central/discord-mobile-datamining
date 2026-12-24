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
let closure_7 = async function _getIsPhoenixEntrypointVisible() {
  closure_3 = tmp2;
  closure_131_0 = closure_0;
  let flag = closure_1;
  if (closure_1 === undefined) {
    flag = false;
  }
  closure_131_1 = flag;
  await "formatToPlainString";
  await closure_132_0(closure_132_2[3]).getPhoenixInstallState();
  const merged = Object.assign(value);
  closure_131_2 = { isStaffOrDeveloper: closure_132_4.isDeveloper };
  return closure_132_6(
    closure_131_2,
    closure_132_1(closure_132_2[4]).getConfig(
      { location: closure_131_0 },
      { autoTrackExposure: closure_132_5(closure_131_1, closure_131_2) },
    ).enabled,
  );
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
