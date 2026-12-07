// === Module 12098: useGameOrganizationInvitePicker ===

// Module 12098 (useGameOrganizationInvitePicker)
import getGameOrganizationInviteSendStateKey from "getGameOrganizationInviteSendStateKey" /* 12088 */;
import groupInvitableGameOrganizationsByApplicationDefault from "groupInvitableGameOrganizationsByApplication" /* 12099 */;
import sendGameOrganizationInviteDefault from "sendGameOrganizationInvite" /* 12100 */;
import showGameOrganizationInviteErrorToastDefault from "showGameOrganizationInviteErrorToast" /* 12103 */;
import noop from "module_19" /* 19 */;
import UserStore from "UserStore" /* 1389 */;

const require = globalThis.__r;
const getGameOrganizationInviteSendStateKeyDefault = getGameOrganizationInviteSendStateKey;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/game_organization_invites/useGameOrganizationInvitePicker.tsx");

export default function useGameOrganizationInvitePicker(arg0, source) {
  _require = arg0;
  importDefault = source;
  items = [UserStore];
  stateFromStores = require("initialize").useStateFromStores(items, () => UserStore.getUser(closure_0));
  let tmp2 = require("useInvitableGameOrganizations")("game_organization_invite_picker");
  const data = tmp2.data;
  const items1 = [data];
  const items2 = [stateFromStores, source];
  const memo = data.useMemo(() => {
    let tmp2 = null;
    if (null != data) {
      tmp2 = groupInvitableGameOrganizationsByApplicationDefault(tmp);
    }
    return tmp2;
  }, items1);
  let obj = require("initialize");
  return {
    user: stateFromStores,
    groups: memo,
    error: tmp2.error,
    handleInvite: data.useCallback((guildId) => {
      if (null != stateFromStores) {
        const result = getGameOrganizationInviteSendStateKey.toLinkedGameOrganization(guildId);
        const tmp8 = getGameOrganizationInviteSendStateKeyDefault(result);
        const obj2 = { source, linkedGuildId: guildId.guildId };
        sendGameOrganizationInviteDefault(tmp8, result, stateFromStores, showGameOrganizationInviteErrorToastDefault, obj2);
      }
    }, items2)
  };
};