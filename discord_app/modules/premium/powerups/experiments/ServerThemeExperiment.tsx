// === Module 13242: ServerThemeExperiment ===

// Module 13242 (ServerThemeExperiment)
import createExperiment from "module_5568" /* 5568 */;
import size from "module_2" /* 2 */;

const obj = { kind: "guild", id: "2026-04_server_theme", label: "Server Theme", defaultConfig: { enabled: false, rollbackEnabled: false }, treatments: null };
const items = [{ id: 0, label: "Control", config: { enabled: false, rollbackEnabled: false } }, { id: 1, label: "Enable Server Theme", config: { enabled: true, rollbackEnabled: false } }, { id: 2, label: "Rollback UI for Server Theme", config: { enabled: true, rollbackEnabled: true } }];
obj.treatments = items;
const experiment = createExperiment.createExperiment(obj);
const result = size.fileFinishedImporting("modules/premium/powerups/experiments/ServerThemeExperiment.tsx");

export const ServerThemeExperiment = experiment;
export function getServerThemeRollbackEnabled(guildId, location) {
  return experiment.getCurrentConfig({ guildId, location }, { autoTrackExposure: false }).rollbackEnabled;
}
export function useServerThemeRollbackEnabled(guildId, useMarketablePowerupPerks) {
  return experiment.useExperiment({ guildId, location: useMarketablePowerupPerks }, { autoTrackExposure: false }).rollbackEnabled;
}