// discord_app/modules/game_organizations/LinkedGameOrganizationExperiment.tsx
import ApexExperiment from "../experiments/apex/index.tsx";
import size from "../../../_runtime/metro/00002__.js";

const obj = { kind: "guild", name: "2026-09-linked-guilds", defaultConfig: { enabled: false }, variations: null };
const obj2 = { 1: null };
obj2[1] = { enabled: true };
obj.variations = obj2;
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/game_organizations/LinkedGameOrganizationExperiment.tsx");

export const LinkedGameOrganizationExperiment = apexExperiment;
export function useLinkedGameOrganizationExperimentEnabled(id, GuildSettingsModalLanding) {
  let str = id;
  if (id == null) {
    str = "";
  }
  return apexExperiment.useConfig({ guildId: str, location: GuildSettingsModalLanding }).enabled;
}
export function getLinkedGameOrganizationExperimentEnabled(guildId, location) {
  return apexExperiment.getConfig({ guildId, location }).enabled;
}
