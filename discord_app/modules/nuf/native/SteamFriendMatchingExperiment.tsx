// === Module 15516: SteamFriendMatchingExperiment ===

// Module 15516 (SteamFriendMatchingExperiment)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5982 */;
import ApexExperiment from "ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

const apexExperiment = ApexExperiment.createApexExperiment({ name: "2026-12-steam-friend-matching", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } });
const result = size.fileFinishedImporting("modules/nuf/native/SteamFriendMatchingExperiment.tsx");

export default apexExperiment;
export function isSteamFriendMatchingEnabled() {
  let enabled = apexExperiment.getConfig({ location: "mobile_nuf_steam_contact_sync" }).enabled;
  if (enabled) {
    enabled = !AgeVerificationUtils.isVerifiedTeen();
  }
  return enabled;
}