// discord_app/modules/tabs/TabsExperiment.tsx
import utils_PlatformUtils from "../../../discord_common/js/shared/utils/PlatformUtils.tsx";
import ApexExperiment from "../experiments/apex/index.tsx";
import size from "../../../_runtime/metro/00002__.js";

const apexExperiment = ApexExperiment.createApexExperiment({
  name: "2026-12-desktop-channel-tabs",
  kind: "user",
  defaultConfig: { enabled: false, newTabExperience: "popout" },
  variations: {
    0: { enabled: false, newTabExperience: "popout" },
    1: { enabled: true, newTabExperience: "popout" },
    2: { enabled: true, newTabExperience: "friends" },
  },
});
const result = size.fileFinishedImporting("modules/tabs/TabsExperiment.tsx");

export default apexExperiment;
export function useTabsExperimentEnabled(location) {
  const obj2 = { autoTrackExposure: utils_PlatformUtils.isDesktop() };
  let enabled = apexExperiment.useConfig({ location }, obj2).enabled;
  if (enabled) {
    enabled = utils_PlatformUtils.isDesktop();
    const tmpResult = utils_PlatformUtils;
  }
  return enabled;
}
export function getTabsExperimentEnabled(navigateActiveTabHistory) {
  let enabled = utils_PlatformUtils.isDesktop();
  if (enabled) {
    const obj2 = { location: navigateActiveTabHistory };
    enabled = apexExperiment.getConfig(obj2).enabled;
  }
  return enabled;
}
