// discord_app/modules/parent_tools/hooks/useUserIsTeenAgeGroup.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import FamilyCenterStore from "../FamilyCenterStore.tsx";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/parent_tools/hooks/useUserIsTeenAgeGroup.tsx");

export default function useUserIsTeenAgeGroup() {
  items = [FamilyCenterStore];
  const stateFromStores = initialize.useStateFromStores(items, () => ageGroup.getAgeGroup());
  let tmp2 = "teen" === stateFromStores;
  if (!tmp2) {
    tmp2 = "unconfirmed" === stateFromStores;
  }
  return tmp2;
}
