// discord_app/modules/game_organizations/useLinkedGameOrganizationManagement.tsx
import _mod19 from "../../../_runtime/metro/00019__.js";
import Constants from "../../Constants.tsx";
import GuildChannelStore from "../../stores/GuildChannelStore.tsx";
import GuildRoleStore from "../../stores/GuildRoleStore.tsx";
import PermissionStore from "../../stores/PermissionStore.tsx";
import RelationshipStore from "../../stores/RelationshipStore.tsx";
import UserStore from "../../stores/UserStore.tsx";
import size from "../../../_runtime/metro/00002__.js";

const require = globalThis.__r;

const useMemo = _mod19.useMemo;
const Permissions = Constants.Permissions;
const result = size.fileFinishedImporting("modules/game_organizations/useLinkedGameOrganizationManagement.tsx");

export default function useLinkedGameOrganizationManagement(id, id2) {
  _require = id;
  id = id.id;
  id2 = id2.id;
  const applicationId = id2.applicationId;
  const getOrFetchApplication = require("useGetOrFetchApplications").useGetOrFetchApplication(applicationId);
  let obj = require("useGetOrFetchApplications");
  let tmp2 = id(id2[8])(applicationId);
  const tmp3 = id(id2[9])(id, id2);
  items = [PermissionStore];
  const items1 = [id];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => PermissionStore.can(Permissions.MANAGE_ROLES, closure_0),
    items1,
  );
  const obj2 = require("initialize");
  const obj3 = require("useChannelsAllowedToUnlink");
  const tmp5 = require("useChannelsAllowedToUnlink").useChannelsAllowedToUnlink(id).length > 0;
  const items2 = [GuildRoleStore];
  const items3 = [id, id2, applicationId];
  const stateFromStoresArray = require("initialize").useStateFromStoresArray(
    items2,
    () => {
      const sortedRoles = GuildRoleStore.getSortedRoles(id);
      return sortedRoles.filter((tags) => {
        let tmp = tags.tags.game_organization_id === id2;
        if (tmp) {
          tmp = tags.tags.game_organization_application_id === applicationId;
        }
        return tmp;
      });
    },
    items3,
  );
  const obj4 = require("initialize");
  const items4 = [stateFromStoresArray1];
  const items5 = [id, id2, applicationId];
  stateFromStoresArray1 = require("initialize").useStateFromStoresArray(
    items4,
    () => {
      const selectableChannels = GuildChannelStore.getSelectableChannels(id);
      const mapped = selectableChannels.map((channel) => channel.channel);
      return mapped.filter((linkedLobby) => {
        linkedLobby = linkedLobby.linkedLobby;
        application_id = undefined;
        if (linkedLobby != null) {
          application_id = linkedLobby.application_id;
        }
        let tmp2 = application_id === applicationId;
        if (tmp2) {
          tmp2 = linkedLobby.game_organization_id === id2;
        }
        return tmp2;
      });
    },
    items5,
  );
  const obj6 = {
    application: getOrFetchApplication,
    game: tmp2,
    canUnlink: tmp3,
    canManageRoles: stateFromStores,
    canManageLinkedChannels: tmp5,
    roles: stateFromStoresArray,
    channelLinks: null,
  };
  const items6 = [stateFromStoresArray1];
  obj6.channelLinks = applicationId(
    () =>
      stateFromStoresArray1.map((id) => {
        const obj = {
          id: id.id,
          channelName: id(id2[12]).computeChannelName(id, closure_1_8, closure_1_7),
          chatName: null,
        };
        const linkedLobby = id.linkedLobby;
        let lobby_name;
        if (linkedLobby != null) {
          lobby_name = linkedLobby.lobby_name;
        }
        if (lobby_name == null) {
          lobby_name = null;
        }
        obj.chatName = lobby_name;
        return obj;
      }),
    items6,
  );
  return obj6;
}
