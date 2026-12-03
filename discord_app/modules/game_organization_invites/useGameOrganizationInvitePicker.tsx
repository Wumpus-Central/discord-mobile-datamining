// discord_app/modules/game_organization_invites/useGameOrganizationInvitePicker.tsx
import getGameOrganizationInviteSendStateKey from "getGameOrganizationInviteSendStateKey.tsx";
import groupInvitableGameOrganizationsByApplicationDefault from "groupInvitableGameOrganizationsByApplication.tsx";
import sendGameOrganizationInviteDefault from "sendGameOrganizationInvite.tsx";
import showGameOrganizationInviteErrorToastDefault from "showGameOrganizationInviteErrorToast.native.tsx";
import noop from "../../../_runtime/metro/00019__.js";
import UserStore from "../../stores/UserStore.tsx";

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
        sendGameOrganizationInviteDefault(
          tmp8,
          result,
          stateFromStores,
          showGameOrganizationInviteErrorToastDefault,
          obj2,
        );
      }
    }, items2),
  };
}
