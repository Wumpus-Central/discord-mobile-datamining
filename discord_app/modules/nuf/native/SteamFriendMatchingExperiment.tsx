// discord_app/modules/nuf/native/SteamFriendMatchingExperiment.tsx
import AgeVerificationUtils from "../../age_assurance/AgeVerificationUtils.tsx";
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const apexExperiment = ApexExperiment.createApexExperiment({
  name: "2026-12-steam-friend-matching",
  kind: "user",
  defaultConfig: { enabled: false, selectionStyle: "individual" },
  variations: {
    0: { enabled: false, selectionStyle: "individual" },
    1: { enabled: true, selectionStyle: "individual" },
    2: { enabled: true, selectionStyle: "batch" },
  },
});
const result = size.fileFinishedImporting("modules/nuf/native/SteamFriendMatchingExperiment.tsx");

export default apexExperiment;
export function isSteamFriendMatchingEnabled() {
  let enabled = apexExperiment.getConfig({ location: "mobile_nuf_steam_contact_sync" }).enabled;
  if (enabled) {
    enabled = !AgeVerificationUtils.isVerifiedTeen();
  }
  return enabled;
}
