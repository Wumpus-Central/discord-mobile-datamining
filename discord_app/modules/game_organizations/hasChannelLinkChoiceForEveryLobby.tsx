// === Module 21134: hasChannelLinkChoiceForEveryLobby ===

// Module 21134 (hasChannelLinkChoiceForEveryLobby)
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21115 */;
import size from "module_2" /* 2 */;

let closure_0 = GameOrganizationsConstants.GameOrganizationChannelLinkType;
const result = size.fileFinishedImporting("modules/game_organizations/hasChannelLinkChoiceForEveryLobby.tsx");

export default function hasChannelLinkChoiceForEveryLobby(arr, arg1) {
  constants = arg1;
  return arr.every((item) => {
    let tmp2 = null != tmp;
    if (tmp2) {
      let tmp4 = tmp.type === constants.EXISTING;
      if (!tmp4) {
        tmp4 = "" !== tmp.new_channel_name;
      }
      tmp2 = tmp4;
    }
    return tmp2;
  });
};