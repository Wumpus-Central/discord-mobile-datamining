// discord_app/modules/hexagon_campaign/HexagonCampaignExperiment.tsx
import ApexExperiment from "../experiments/apex/index.tsx";
import size from "../../../_runtime/metro/00002__.js";

const apexExperiment = ApexExperiment.createApexExperiment({
  kind: "user",
  name: "2026-09-hexagon-campaign-client",
  defaultConfig: { enabled: false },
  variations: { 0: { enabled: false }, 1: { enabled: true }, 2: { enabled: true } },
});
const result = size.fileFinishedImporting("modules/hexagon_campaign/HexagonCampaignExperiment.tsx");

export const HexagonCampaignClientExperiment = apexExperiment;
export function useIsHexagonCampaignEnabled(location) {
  return apexExperiment.useConfig({ location }).enabled;
}
export function getIsHexagonCampaignEnabled(location) {
  return apexExperiment.getConfig({ location }).enabled;
}
