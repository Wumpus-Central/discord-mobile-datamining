// discord_app/modules/quests/experiments/MobileQuestBarStandardCtaExperiment.tsx
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const apexExperiment = ApexExperiment.createApexExperiment({
  name: "2026-11-mobile-quest-bar-standard-cta",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true } },
});
const result = size.fileFinishedImporting("modules/quests/experiments/MobileQuestBarStandardCtaExperiment.tsx");

export const MobileQuestBarStandardCtaExperiment = apexExperiment;
