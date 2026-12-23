// discord_app/modules/integration_settings/useUnlinkLinkedLobbyBody.tsx
import _modDef2771 from "../game_organizations/GameOrganizations.messages.js";
import GuildStore from "../../stores/GuildStore.tsx";
import PermissionStore from "../../stores/PermissionStore.tsx";

const require = globalThis.__r;

const require = fn;
const Permissions = fn(1071).Permissions;
const size = fn(2);
const result = size.fileFinishedImporting("modules/integration_settings/useUnlinkLinkedLobbyBody.tsx");

export default function useUnlinkLinkedLobbyBody(guild_id) {
  _require = guild_id;
  items = [GuildStore, PermissionStore];
  const items1 = [guild_id];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      const linkedLobby = guild_id.linkedLobby;
      let game_organization_id;
      if (linkedLobby != null) {
        game_organization_id = linkedLobby.game_organization_id;
      }
      let canResult = null != game_organization_id;
      if (canResult) {
        canResult = PermissionStore.can(Permissions.ADMINISTRATOR, GuildStore.getGuild(guild_id.guild_id));
      }
      return canResult;
    },
    items1,
  );
  const obj = require("initialize");
  guild_id = null;
  if (stateFromStores) {
    guild_id = guild_id.guild_id;
  }
  const linkedGameOrganization = require("useLinkedGameOrganization").useLinkedGameOrganization(guild_id);
  const obj2 = require("useLinkedGameOrganization");
  const intl = tmp(1114).intl;
  if (stateFromStores) {
    const obj3 = { displayNoun: tmp7, settingsSectionName: null };
    const intl2 = tmp(1114).intl;
    obj3.settingsSectionName = intl2.string(_modDef2771.SwOlOR);
    let formatToPlainStringResult = intl.formatToPlainString(_modDef2771.TExcy7, obj3);
  } else {
    formatToPlainStringResult = intl.string(tmp(1114).t.PX425m);
  }
  return formatToPlainStringResult;
}
