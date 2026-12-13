// discord_app/modules/qualtrics/CUJSurveyCardExperiment.tsx
import apex_ApexExperimentDefault from "../experiments/apex/ApexExperiment.tsx";

const size = fn(2);
const result = size.fileFinishedImporting("modules/qualtrics/CUJSurveyCardExperiment.tsx");

export default apex_ApexExperimentDefault({
  kind: "user",
  name: "2026-11-cuj-survey-card",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
