// discord_app/modules/in_app_reports/IarCallReportingExperiment.tsx
import ApexExperiment from "../experiments/apex/index.tsx";
import size from "../../../_runtime/metro/00002__.js";

const apexExperiment = ApexExperiment.createApexExperiment({
  name: "2026-12-call-live-reporting-v1",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
const result = size.fileFinishedImporting("modules/in_app_reports/IarCallReportingExperiment.tsx");

export default apexExperiment;
export function useIsIarCallReportingEnabled(location) {
  let flag = stateFromStores1;
  if (stateFromStores1 === undefined) {
    flag = true;
  }
  return flag;
}
