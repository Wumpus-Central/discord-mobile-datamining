// === Module 17123: useUserIsTeenAgeGroup ===

// Module 17123 (useUserIsTeenAgeGroup)
import initialize from "initialize" /* 504 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8429 */;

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
};