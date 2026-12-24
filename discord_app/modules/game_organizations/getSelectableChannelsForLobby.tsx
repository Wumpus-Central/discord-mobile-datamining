// === Module 21146: getSelectableChannelsForLobby ===

// Module 21146 (getSelectableChannelsForLobby)
import _slicedToArray from "module_32" /* 32 */;

const constants = fn(21129).GameOrganizationChannelLinkType;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/getSelectableChannelsForLobby.tsx");

export default function getSelectableChannelsForLobby(arg0, arr, arg2) {
  closure_0 = arg0;
  const entries = Object.entries(arg2);
  set = new Set();
  while (tmp2 !== undefined) {
    let tmp5 = _slicedToArray(tmp3, 2);
    let tmp6 = tmp5[1];
    let tmp7 = tmp5[0] !== arg0;
    if (tmp7) {
      let type;
      if (tmp6 != null) {
        type = tmp6.type;
      }
      tmp7 = type === constants.EXISTING;
    }
    if (tmp7) {
      let addResult = set.add(tmp6.existing_channel_id);
    }
    continue;
  }
  return arr.filter((linkedLobby) => {
    let tmp = null == linkedLobby.linkedLobby;
    if (!tmp) {
      tmp = linkedLobby.linkedLobby.lobby_id === closure_0;
    }
    if (tmp) {
      tmp = !set.has(linkedLobby.id);
    }
    return tmp;
  });
};