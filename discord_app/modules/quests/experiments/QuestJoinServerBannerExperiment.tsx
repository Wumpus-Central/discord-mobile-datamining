// discord_app/modules/quests/experiments/QuestJoinServerBannerExperiment.tsx
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const apexExperiment = ApexExperiment.createApexExperiment({
  name: "2026-12-quest-join-server-banner",
  kind: "user",
  defaultConfig: { showBanner: false },
  variations: { 0: { showBanner: false }, 1: { showBanner: true } },
});
const result = size.fileFinishedImporting("modules/quests/experiments/QuestJoinServerBannerExperiment.tsx");

export const QuestJoinServerBannerExperiment = apexExperiment;
