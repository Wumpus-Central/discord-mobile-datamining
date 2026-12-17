// discord_app/modules/game_invite_channels/GameInvitesListViewExperiment.tsx
import ApexExperiment from "../experiments/apex/index.tsx";
import size from "../../../_runtime/metro/00002__.js";

const obj = {
  kind: "user",
  name: "2026-12-game-invites-channels-list-view",
  defaultConfig: { enabled: false },
  variations: null,
};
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
