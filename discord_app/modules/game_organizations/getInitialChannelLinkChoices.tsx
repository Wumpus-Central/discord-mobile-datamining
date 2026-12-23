// === Module 21122: getInitialChannelLinkChoices ===

// Module 21122 (getInitialChannelLinkChoices)
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21115 */;
import size from "module_2" /* 2 */;

let closure_0 = GameOrganizationsConstants.GameOrganizationChannelLinkType;
const result = size.fileFinishedImporting("modules/game_organizations/getInitialChannelLinkChoices.tsx");

export default function getInitialChannelLinkChoices(arg0, arg1) {
  closure_0 = arg1;
  let obj = {};
  function _loop(iter) {
    const found = iter.find((linkedLobby) => {
      linkedLobby = linkedLobby.linkedLobby;
      let lobby_id;
      if (linkedLobby != null) {
        lobby_id = linkedLobby.lobby_id;
      }
      return lobby_id === iter.lobbyId;
    });
    if (null != found) {
      obj = { type: iter.EXISTING, existing_channel_id: found.id };
      obj[iter.lobbyId] = obj;
    }
  }
  const iter = arg0[Symbol.iterator]();
  while (iter !== undefined) {
    let _loopResult = _loop(iter.next());
    continue;
  }
  return obj;
};