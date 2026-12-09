// discord_app/modules/game_organization_invites/GameOrganizationInviteStore.tsx
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants.tsx";
import GameOrganizationModels from "../game_organizations/GameOrganizationModels.tsx";
import fromServerGameOrganization from "fromServerGameOrganization.tsx";
import size from "../../../_runtime/metro/00002__.js";

const constants = GameOrganizationInviteConstants.GameOrganizationInviteStates;
let map = new Map();
let set = new Set();
const Store = initializeDefault.Store;
class GameOrganizationInviteStore extends Store {}
const prototype = GameOrganizationInviteStore.prototype;
prototype["getInvite"] = function getInvite(arg0) {
  value = map.get(arg0);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["getInvites"] = function getInvites() {
  return map;
};
prototype["isJoinFlowPending"] = function isJoinFlowPending(code) {
  return set.has(code);
};
prototype["getPendingJoinFlowCodes"] = function getPendingJoinFlowCodes() {
  return set;
};
GameOrganizationInviteStore.displayName = "GameOrganizationInviteStore";
const gameOrganizationInviteStore = new GameOrganizationInviteStore(DispatcherDefault, {
  GAME_ORGANIZATION_INVITE_RESOLVE: function handleResolve(code) {
    code = code.code;
    if (map.has(code)) {
      return false;
    } else {
      const _Map = Map;
      map = new Map(map);
      const obj = { code, state: constants.RESOLVING };
      const result = map.set(code, obj);
    }
  },
  GAME_ORGANIZATION_INVITE_RESOLVE_SUCCESS: function handleResolveSuccess(invite) {
    invite = invite.invite;
    map = new Map(map);
    const obj = {
      code: invite.code,
      state: constants.RESOLVED,
      inviterId: invite.inviter_id,
      accepted: invite.accepted,
      guildId: invite.guild.id,
      organization: GameOrganizationModels.gameOrganizationFromServer(game_organization),
      application: null,
      linkedGuild: null,
    };
    ({ game_organization, application, guild } = invite);
    obj.application = fromServerGameOrganization.fromServerGameOrganizationApplication(application);
    obj.linkedGuild = fromServerGameOrganization.fromServerGameOrganizationGuild(guild);
    const result = map.set(invite.code, obj);
  },
  GAME_ORGANIZATION_INVITE_RESOLVE_FAILURE: function handleResolveFailure(arg0) {
    ({ code, error } = arg0);
    value = map.get(code);
    state = undefined;
    if (value != null) {
      state = value.state;
    }
    if (state === constants.RESOLVED) {
      if (404 !== error.status) {
        return false;
      }
    }
    map = new Map(map);
    const result = map.set(code, { code, state: constants.ERROR, error });
    const obj = { code, state: constants.ERROR, error };
  },
  GAME_ORGANIZATION_INVITE_ACCEPT_SUCCESS: function handleAcceptSuccess(code) {
    code = code.code;
    value = map.get(code);
    state = undefined;
    if (value != null) {
      state = value.state;
    }
    if (state !== constants.RESOLVED) {
      return false;
    } else {
      const _Map = Map;
      map = new Map(map);
      const obj = {};
      const merged = Object.assign(value);
      obj.accepted = true;
      const result = map.set(code, obj);
    }
  },
  GAME_ORGANIZATION_JOIN_FLOW_PENDING: function handleJoinFlowPending(arg0) {
    ({ code, pending } = arg0);
    if (set.has(code) === pending) {
      return false;
    } else {
      const _Set = Set;
      set = new Set(set);
      if (pending) {
        set.add(code);
      } else {
        set.delete(code);
      }
    }
  },
});
let result = size.fileFinishedImporting("modules/game_organization_invites/GameOrganizationInviteStore.tsx");

export default gameOrganizationInviteStore;
