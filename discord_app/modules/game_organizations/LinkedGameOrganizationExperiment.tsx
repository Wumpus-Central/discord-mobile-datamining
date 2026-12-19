// === Module 20750: LinkedGameOrganizationExperiment ===

// Module 20750 (LinkedGameOrganizationExperiment)
import ApexExperiment from "ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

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