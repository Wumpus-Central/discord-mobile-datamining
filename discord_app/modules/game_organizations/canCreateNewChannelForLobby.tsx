// === Module 21003: canCreateNewChannelForLobby ===

// Module 21003 (canCreateNewChannelForLobby)
import _slicedToArray from "module_32" /* 32 */;

const constants = fn(20985).GameOrganizationChannelLinkType;
const MAX_GUILD_CHANNELS = fn(5157).MAX_GUILD_CHANNELS;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/canCreateNewChannelForLobby.tsx");

export default function canCreateNewChannelForLobby(arg0, arg1, arg2) {
  let num = 0;
  const entries = Object.entries(arg1);
  while (tmp2 !== undefined) {
    let tmp5 = _slicedToArray(tmp3, 2);
    let tmp6 = tmp5[1];
    let tmp7 = tmp5[0] !== arg0;
    if (tmp7) {
      let type;
      if (tmp6 != null) {
        type = tmp6.type;
      }
      tmp7 = type === constants.NEW;
    }
    if (tmp7) {
      num = num + 1;
    }
    continue;
  }
  return arg2 + num < MAX_GUILD_CHANNELS;
};