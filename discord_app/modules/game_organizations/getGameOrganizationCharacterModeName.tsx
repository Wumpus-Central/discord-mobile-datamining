// === Module 12180: getGameOrganizationCharacterModeName ===

// Module 12180 (getGameOrganizationCharacterModeName)
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 12174 */;

let closure_1 = fn(12171).GameOrganizationCharacterMode;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/getGameOrganizationCharacterModeName.tsx");

export default function getGameOrganizationCharacterModeName(arg0) {
  if (null != arg0) {
    const configs = GameOrganizationApplicationConfigStore.getConfigs();
    value = configs.get(arg0);
    let tmp3;
    if (null != value) {
      tmp3 = closure_1[value.characterMode];
    }
    return tmp3;
  }
};