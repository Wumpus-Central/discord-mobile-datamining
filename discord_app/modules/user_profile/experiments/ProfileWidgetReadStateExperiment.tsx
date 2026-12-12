// discord_app/modules/user_profile/experiments/ProfileWidgetReadStateExperiment.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import ApexExperimentStore from "../../experiments/apex/ApexExperimentStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
function getProfileWidgetReadStateConfigPeek() {
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  if (null == id) {
    return null;
  } else {
    const assignment = ApexExperimentStore.getAssignment("user", id, apexExperiment.definition.name);
    let variantId;
    if (assignment != null) {
      variantId = assignment.variantId;
    }
    let tmp7 = null;
    if (null != variantId) {
      tmp7 = null;
      if (!assignment.useAsEligibility) {
        let tmp9 = obj2[assignment.variantId];
        if (tmp9 == null) {
          tmp9 = null;
        }
        tmp7 = tmp9;
      }
    }
    return tmp7;
  }
}
const obj = { enabled: false };
const obj2 = { 0: obj, 1: { enabled: true } };
const ApexExperiment = fn(1453);
const apexExperiment = ApexExperiment.createApexExperiment({
  name: "2026-12-profile-widget-read-state",
  kind: "user",
  defaultConfig: obj,
  variations: obj2,
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/experiments/ProfileWidgetReadStateExperiment.tsx");

export default apexExperiment;
export { getProfileWidgetReadStateConfigPeek };
export function useProfileWidgetReadStateConfigPeek() {
  items = [UserStore, ApexExperimentStore];
  return initialize.useStateFromStores(items, getProfileWidgetReadStateConfigPeek);
}
export function ProfileWidgetReadStateExposure(location) {
  const config = apexExperiment.useConfig({ location: location.location });
  return null;
}
