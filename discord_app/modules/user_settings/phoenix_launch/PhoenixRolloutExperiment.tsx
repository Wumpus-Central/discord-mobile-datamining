// discord_app/modules/user_settings/phoenix_launch/PhoenixRolloutExperiment.tsx
import ApexExperiment2 from "../../experiments/apex/index.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";

require = fn;
function parseRolloutVersion(config) {
  if (null != config) {
    if ("" !== config) {
      try {
        const _JSON = JSON;
        const parsed = JSON.parse(config);
        let v;
        if (typeof parsed === "object") {
          if (null != parsed) {
            v = parsed.v;
          }
        }
        if (typeof v === "number") {
          const _Number = Number;
          if (Number.isSafeInteger(v)) {
            if (v >= 0) {
              if (v <= 2147483647) {
                return v;
              }
            }
          }
        }
      } catch (err) {
        return tmp;
      }
    }
  }
}
let obj = { forcedClient: null };
let obj2 = { 0: { forcedClient: null }, 1: { forcedClient: fn(17916).LaunchClient.PHOENIX }, 2: null };
let obj3 = { forcedClient: fn(17916).LaunchClient.PHOENIX };
obj2[2] = { forcedClient: fn(17916).LaunchClient.LEGACY };
const ApexExperiment = fn(1453);
const apexExperiment = ApexExperiment.createApexExperiment({
  name: "2026-11-phoenix-rollout",
  kind: "user",
  defaultConfig: obj,
  variations: obj2,
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/PhoenixRolloutExperiment.tsx");

export default apexExperiment;
export const PHOENIX_ROLLOUT_DEFAULT_CONFIG = obj;
export const PHOENIX_ROLLOUT_VARIATIONS = obj2;
export { parseRolloutVersion };
export function readRolloutConfig(getConfig, id, location) {
  const forcedClient = getConfig.getConfig({ location }, { autoTrackExposure: false }).forcedClient;
  const ApexExperimentStore = ApexExperiment2.ApexExperimentStore;
  const tmp = _slicedToArray(
    ApexExperimentStore.getConfigEvaluationAndAssignment("user", id, getConfig.definition.name),
    2,
  )[1];
  if (null != tmp) {
    if (true !== tmp.useAsEligibility) {
      const tmp3 = parseRolloutVersion(tmp.config);
      if (null == tmp3) {
        const obj2 = { forcedClient };
        let obj3 = obj2;
      } else {
        obj3 = { forcedClient, v: tmp3 };
      }
      return obj3;
    }
  }
  return { forcedClient };
}
export function getPhoenixRolloutConfig(id, PhoenixRolloutManager) {
  const forcedClient = apexExperiment.getConfig(
    { location: PhoenixRolloutManager },
    { autoTrackExposure: false },
  ).forcedClient;
  const ApexExperimentStore = ApexExperiment2.ApexExperimentStore;
  const tmp = _slicedToArray(
    ApexExperimentStore.getConfigEvaluationAndAssignment("user", id, apexExperiment.definition.name),
    2,
  )[1];
  if (null != tmp) {
    if (true !== tmp.useAsEligibility) {
      const tmp3 = parseRolloutVersion(tmp.config);
      if (null == tmp3) {
        const obj2 = { forcedClient };
        let obj3 = obj2;
      } else {
        obj3 = { forcedClient, v: tmp3 };
      }
    }
    return obj3;
  }
  obj3 = { forcedClient };
  const obj = { location: PhoenixRolloutManager };
}
