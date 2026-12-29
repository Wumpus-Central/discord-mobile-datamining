// discord_app/modules/conjure/experiments/ConjureConnectedAppsPanelExperiment.tsx
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const require = globalThis.__r;

let obj = {
  name: "2026-12-conjure-connected-apps-panel",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: null,
};
let obj2 = { 1: null };
obj2[1] = { enabled: true };
obj.variations = obj2;
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/conjure/experiments/ConjureConnectedAppsPanelExperiment.tsx");

export const ConjureConnectedAppsPanelExperiment = apexExperiment;
export function useIsConjureConnectedAppsPanelEnabled(isInMainTabs, ConjureConnectedAppsChatInset, arg2) {
  _require = isInMainTabs;
  dependencyMap = ConjureConnectedAppsChatInset;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.autoTrackExposure;
  if (flag === undefined) {
    flag = true;
  }
  items = [require("ApexExperiment").ApexExperimentStore];
  const items1 = [isInMainTabs, ConjureConnectedAppsChatInset, flag];
  return require("initialize").useStateFromStores(
    items,
    () => {
      let enabled = closure_0;
      if (closure_0) {
        const obj = { location: _location };
        const obj2 = { autoTrackExposure: flag };
        enabled = apexExperiment.getConfig(obj, obj2).enabled;
      }
      return enabled;
    },
    items1,
  );
}
export function isConjureConnectedAppsPanelEnabled(location) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let autoTrackExposure = obj.autoTrackExposure;
  if (autoTrackExposure === undefined) {
    autoTrackExposure = true;
  }
  return apexExperiment.getConfig({ location }, { autoTrackExposure }).enabled;
}
