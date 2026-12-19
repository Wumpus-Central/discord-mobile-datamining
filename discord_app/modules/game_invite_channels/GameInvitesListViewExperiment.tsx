// === Module 8360: GameInvitesListViewExperiment ===

// Module 8360 (GameInvitesListViewExperiment)
import ApexExperiment from "ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

const obj = { kind: "user", name: "2026-12-game-invites-channels-list-view", defaultConfig: { enabled: false }, variations: null };
const obj2 = { 1: null };
obj2[1] = { enabled: true };
obj.variations = obj2;
let closure_0 = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/game_invite_channels/GameInvitesListViewExperiment.tsx");

export function useGameInvitesListViewEnabled() {
  const enabled = closure_0.useConfig({ location: "GameInvitesListView" }).enabled;
  return false;
}
export function getGameInvitesListViewEnabled() {
  return false;
}