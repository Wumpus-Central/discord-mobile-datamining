// === Module 19081: CUJSurveyCardExperiment ===

// Module 19081 (CUJSurveyCardExperiment)
import apex_ApexExperimentDefault from "apex/ApexExperiment" /* 1456 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/qualtrics/CUJSurveyCardExperiment.tsx");

export default apex_ApexExperimentDefault({ kind: "user", name: "2026-11-cuj-survey-card", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } });