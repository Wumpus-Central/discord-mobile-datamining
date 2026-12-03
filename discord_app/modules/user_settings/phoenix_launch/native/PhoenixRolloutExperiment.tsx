// discord_app/modules/user_settings/phoenix_launch/native/PhoenixRolloutExperiment.tsx
import ApexExperiment2 from "../../../experiments/apex/index.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";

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
const ApexExperiment = fn(1453);
let obj2 = { name: "2026-11-phoenix-rollout", kind: "user", defaultConfig: { forcedClient: null }, variations: null };
let obj3 = { 0: { forcedClient: null }, 1: { forcedClient: fn(17622).LaunchClient.PHOENIX }, 2: null };
const obj4 = { forcedClient: fn(17622).LaunchClient.PHOENIX };
obj3[2] = { forcedClient: fn(17622).LaunchClient.LEGACY };
obj2.variations = obj3;
const apexExperiment = ApexExperiment.createApexExperiment(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/native/PhoenixRolloutExperiment.tsx");

export default apexExperiment;
export { parseRolloutVersion };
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
      return obj3;
    }
  }
  return { forcedClient };
}
