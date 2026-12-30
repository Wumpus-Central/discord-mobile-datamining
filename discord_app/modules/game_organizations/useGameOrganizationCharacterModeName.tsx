// === Module 12881: useGameOrganizationCharacterModeName ===

// Module 12881 (useGameOrganizationCharacterModeName)
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 12035 */;

const require = globalThis.__r;

const require = fn;
let closure_3 = fn(12032).GameOrganizationCharacterMode;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/useGameOrganizationCharacterModeName.tsx");

export default function useGameOrganizationCharacterModeName(id) {
  _require = id;
  items = [GameOrganizationApplicationConfigStore];
  const items1 = [id];
  const stateFromStores = require("initialize").useStateFromStores(items, () => {
    value = undefined;
    if (null != closure_0) {
      const configs = GameOrganizationApplicationConfigStore.getConfigs();
      value = configs.get(tmp);
    }
    return value;
  }, items1);
  let tmp2;
  if (null != stateFromStores) {
    tmp2 = closure_3[stateFromStores.characterMode];
  }
  return tmp2;
};