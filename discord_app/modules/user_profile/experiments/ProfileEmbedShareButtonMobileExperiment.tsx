// discord_app/modules/user_profile/experiments/ProfileEmbedShareButtonMobileExperiment.tsx
import ApexExperiment from "../../experiments/apex/index.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const obj = {
  name: "2026-11-profile-embed-share-button-mobile",
  kind: "user",
  defaultConfig: { enabled: false },
  variations: null,
};
const obj2 = { 1: null };
obj2[1] = { enabled: true };
obj.variations = obj2;
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting(
  "modules/user_profile/experiments/ProfileEmbedShareButtonMobileExperiment.tsx",
);

export default apexExperiment;
export function useIsProfileEmbedShareButtonMobileEnabled(UserProfileOverflowMenu) {
  return apexExperiment.useConfig({ location: UserProfileOverflowMenu }).enabled;
}
