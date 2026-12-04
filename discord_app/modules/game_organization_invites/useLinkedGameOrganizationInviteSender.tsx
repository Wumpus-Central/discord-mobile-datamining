// discord_app/modules/game_organization_invites/useLinkedGameOrganizationInviteSender.tsx
import getGameOrganizationInviteSendStateKeyDefault from "getGameOrganizationInviteSendStateKey.tsx";
import sendGameOrganizationInviteDefault from "sendGameOrganizationInvite.tsx";
import showGameOrganizationInviteErrorToastDefault from "showGameOrganizationInviteErrorToast.native.tsx";
import noop from "../../../_runtime/metro/00019__.js";
import GuildStore from "../../stores/GuildStore.tsx";

const require = globalThis.__r;

const require = fn;
let closure_4 = fn(10629).useInstantInviteSendStates;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organization_invites/useLinkedGameOrganizationInviteSender.tsx",
);

export default function useLinkedGameOrganizationInviteSender(linkedGuildId, source) {
  _require = linkedGuildId;
  importDefault = source;
  items = [GuildStore];
  stateFromStores = require("initialize").useStateFromStores(items, () => {
    const guild = GuildStore.getGuild(closure_0);
    let prop;
    if (guild != null) {
      prop = guild.linkedGameOrganization;
    }
    if (prop == null) {
      prop = null;
    }
    return prop;
  });
  let tmp3 = null;
  if (null != stateFromStores) {
    tmp3 = require("getGameOrganizationInviteSendStateKey")(stateFromStores);
  }
  noop = tmp3;
  let tmp5 = closure_4((arg0) => {
    let tmp2;
    if (null != closure_3) {
      tmp2 = arg0[tmp];
    }
    return tmp2;
  });
  closure_4 = tmp5;
  const obj2 = { getSendState: null, handleInvite: null };
  const items1 = [tmp5];
  obj2.getSendState = noop.useCallback((arg0) => {
    let tmp2;
    if (closure_4 != null) {
      tmp2 = tmp[arg0];
    }
    if (tmp2 == null) {
      tmp2 = null;
    }
    return tmp2;
  }, items1);
  const items2 = [stateFromStores, source, linkedGuildId];
  obj2.handleInvite = noop.useCallback((stateFromStores2) => {
    if (null != stateFromStores) {
      const tmp6 = getGameOrganizationInviteSendStateKeyDefault(stateFromStores);
      const obj = { source, linkedGuildId };
      sendGameOrganizationInviteDefault(
        tmp6,
        stateFromStores,
        stateFromStores2,
        showGameOrganizationInviteErrorToastDefault,
        obj,
      );
    }
  }, items2);
  return obj2;
}
