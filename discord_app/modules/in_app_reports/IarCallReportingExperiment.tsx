// === Module 13783: IarCallReportingExperiment ===

// Module 13783 (IarCallReportingExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

const apexExperiment = ApexExperiment.createApexExperiment({ name: "2026-12-call-live-reporting-v1", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } });
const result = size.fileFinishedImporting("modules/in_app_reports/IarCallReportingExperiment.tsx");

export default apexExperiment;
export function useIsIarCallReportingEnabled(location) {
  let flag = stateFromStores;
  if (stateFromStores === undefined) {
    flag = true;
  }
  return flag;
}