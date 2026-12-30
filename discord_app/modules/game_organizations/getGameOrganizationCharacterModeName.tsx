// === Module 12041: getGameOrganizationCharacterModeName ===

// Module 12041 (getGameOrganizationCharacterModeName)
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 12035 */;

let closure_1 = fn(12032).GameOrganizationCharacterMode;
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