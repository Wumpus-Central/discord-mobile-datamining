// === Module 20267: TrafficContextTestExperiment ===

// Module 20267 (TrafficContextTestExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

const apexExperiment = ApexExperiment.createApexExperiment({ name: "2026-12-super-lettuce", kind: "user", defaultConfig: { tc: null }, variations: { 0: { tc: null }, 1: { tc: "sl-v1" } } });
const result = size.fileFinishedImporting("modules/network/TrafficContextTestExperiment.tsx");

export const SUPER_LETTUCE_TC = "sl-v1";
export const TrafficContextTestExperiment = apexExperiment;