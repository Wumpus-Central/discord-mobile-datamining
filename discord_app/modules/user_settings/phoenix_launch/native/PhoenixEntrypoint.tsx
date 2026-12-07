// === Module 17811: PhoenixEntrypoint ===

// Module 17811 (PhoenixEntrypoint)
import useIsStaffOrDeveloperSettingPredicate from "useIsStaffOrDeveloperSettingPredicate" /* 16768 */;
import PhoenixLaunchState from "PhoenixLaunchState" /* 17812 */;
import size from "module_2" /* 2 */;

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