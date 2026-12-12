// discord_app/modules/guild_mod_dash_member_safety/MemberSafetyPermissionsUtils.tsx
import BigFlagUtilsAll from "../../../discord_common/js/shared/utils/BigFlagUtils.tsx";
import BulkRoleActionsExperimentDefault from "BulkRoleActionsExperiment.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import GuildStore from "../../stores/GuildStore.tsx";
import PermissionStore from "../../stores/PermissionStore.tsx";
import UserStore from "../../stores/UserStore.tsx";

const require = globalThis.__r;

const require = fn;
const isGuildOwner = fn(5111).isGuildOwner;
let closure_9 = fn(5180).MemberSafetyPagePermissions;
const Constants = fn(1071);
({ GuildFeatures: closure_10, Permissions: closure_11 } = Constants);
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_mod_dash_member_safety/MemberSafetyPermissionsUtils.tsx");

export function getContextForPermission(arg0) {
  let tmp = items;
  if (items === undefined) {
    items = [UserStore, closure_9];
    tmp = items;
  }
  [obj, obj2] = tmp;
  const guild = obj.getGuild(arg0);
  const currentUser = obj2.getCurrentUser();
  const tmp4 = _slicedToArray(tmp, 2);
}
export function canAccessMemberSafetyPage(arg0) {
  let tmp = arg1;
  if (arg1 === undefined) {
    items = [GuildStore, UserStore];
    tmp = items;
  }
  if (tmp === undefined) {
    const items1 = [UserStore, closure_9];
    tmp = items1;
  }
  [obj, obj2] = tmp;
  const guild = obj.getGuild(arg0);
  const currentUser = obj2.getCurrentUser();
  return false;
}
export function hasBulkBanningPermissions(arg0) {
  let tmp = arg1;
  if (arg1 === undefined) {
    items = [GuildStore, UserStore];
    tmp = items;
  }
  if (tmp === undefined) {
    const items1 = [UserStore, closure_9];
    tmp = items1;
  }
  [obj, obj2] = tmp;
  const guild = obj.getGuild(arg0);
  const currentUser = obj2.getCurrentUser();
  return false;
}
export function canPruneGuildMembers(guild, currentUser) {
  let obj = PermissionStore;
  if (PermissionStore === undefined) {
    obj = PermissionStore;
  }
  const features = guild.features;
  if (features.has(constants.PRUNE_REQUIRES_ADMIN)) {
    let canResult = isGuildOwner(guild, currentUser);
    if (!canResult) {
      canResult = obj.can(constants2.ADMINISTRATOR, guild);
    }
    let canResult1 = canResult;
  } else {
    canResult1 = obj.can(BigFlagUtilsAll.combine(constants2.MANAGE_GUILD, constants2.KICK_MEMBERS), guild);
  }
  return canResult1;
}
export function useCanAccessMemberSafetyPage(id) {
  _require = id;
  items = [GuildStore, UserStore];
  const items1 = [id];
  return require("initialize").useStateFromStores(
    items,
    () => {
      items = [GuildStore, UserStore];
      [obj, obj2] = items;
      const guild = obj.getGuild(closure_0);
      const currentUser = obj2.getCurrentUser();
      return false;
    },
    items1,
  );
}
export function useCanAccessBulkBanningFeature(arg0) {
  _require = arg0;
  closure_129_0 = arg0;
  items = [GuildStore, UserStore];
  const items1 = [arg0];
  let stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      items = [GuildStore, UserStore];
      [obj, obj2] = items;
      const guild = obj.getGuild(closure_0);
      const currentUser = obj2.getCurrentUser();
      return false;
    },
    items1,
  );
  const obj = require("initialize");
  const items2 = [GuildStore, UserStore];
  const items3 = [arg0];
  if (stateFromStores) {
    stateFromStores = obj2.useStateFromStores(
      items2,
      () => {
        items = [GuildStore, UserStore];
        [obj, obj2] = items;
        const guild = obj.getGuild(closure_0);
        const currentUser = obj2.getCurrentUser();
        return false;
      },
      items3,
    );
  }
  return stateFromStores;
}
export function useCanAccessInviteCodeFeature(arg0) {
  _require = arg0;
  items = [GuildStore, PermissionStore];
  const items1 = [arg0];
  return require("initialize").useStateFromStores(
    items,
    () => {
      const guild = GuildStore.getGuild(closure_0);
      let canResult = null != guild;
      if (canResult) {
        canResult = PermissionStore.can(constants2.MANAGE_GUILD, guild);
      }
      return canResult;
    },
    items1,
  );
}
export function canBulkBanUser(arg0, user) {
  const guild = GuildStore.getGuild(arg0);
  let canManageUserResult = null != guild;
  if (canManageUserResult) {
    canManageUserResult = PermissionStore.canManageUser(constants2.BAN_MEMBERS, user, guild);
  }
  return canManageUserResult;
}
export function useCanBulkBanUser(arg0, arg1) {
  _require = arg0;
  closure_1 = arg1;
  items = [PermissionStore, GuildStore];
  const items1 = [arg0, arg1];
  return require("initialize").useStateFromStores(
    items,
    () => {
      const guild = GuildStore.getGuild(closure_0);
      let canManageUserResult = null != guild;
      if (canManageUserResult) {
        canManageUserResult = PermissionStore.canManageUser(constants2.BAN_MEMBERS, closure_1, guild);
      }
      return canManageUserResult;
    },
    items1,
  );
}
export function useCanAccessBulkActions(guildId) {
  _require = guildId;
  closure_129_0 = guildId;
  items = [GuildStore, UserStore];
  const items1 = [guildId];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      items = [GuildStore, UserStore];
      [obj, obj2] = items;
      const guild = obj.getGuild(closure_0);
      const currentUser = obj2.getCurrentUser();
      return false;
    },
    items1,
  );
  const obj = require("initialize");
  const items2 = [GuildStore, UserStore];
  const items3 = [guildId];
  let canAccessBulkBan = stateFromStores;
  if (stateFromStores) {
    canAccessBulkBan = obj2.useStateFromStores(
      items2,
      () => {
        items = [GuildStore, UserStore];
        [obj, obj2] = items;
        const guild = obj.getGuild(closure_0);
        const currentUser = obj2.getCurrentUser();
        return false;
      },
      items3,
    );
  }
  closure_130_0 = guildId;
  obj2 = require("initialize");
  let canAccessBulkTimeout = BulkRoleActionsExperimentDefault.useConfig({
    guildId,
    location: "Members page bulk actions",
  }).enabled;
  closure_131_0 = guildId;
  let obj4 = { guildId, location: "Members page bulk actions" };
  const items4 = [GuildStore, UserStore];
  const items5 = [guildId];
  const stateFromStores2 = require("initialize").useStateFromStores(
    items4,
    () => {
      items = [GuildStore, UserStore];
      [obj, obj2] = items;
      const guild = obj.getGuild(closure_0);
      const currentUser = obj2.getCurrentUser();
      return false;
    },
    items5,
  );
  const tmpResult = require("initialize");
  const items6 = [GuildStore, PermissionStore, UserStore];
  const items7 = [guildId];
  const stateFromStoresObject = require("initialize").useStateFromStoresObject(
    items6,
    () => {
      items = [GuildStore, UserStore];
      [obj, obj2] = items;
      const guild = obj.getGuild(closure_0);
      const currentUser = obj2.getCurrentUser();
      const obj3 = { role: PermissionStore.can(constants2.MANAGE_ROLES, undefined), kick: null, timeout: null };
      const tmp = _slicedToArray(items, 2);
      obj3.kick = PermissionStore.can(
        BigFlagUtilsAll.combine(constants2.MANAGE_GUILD, constants2.KICK_MEMBERS),
        undefined,
      );
      obj3.timeout = PermissionStore.can(
        BigFlagUtilsAll.combine(constants2.MANAGE_GUILD, constants2.MODERATE_MEMBERS),
        undefined,
      );
      return obj3;
    },
    items7,
  );
  if (canAccessBulkTimeout) {
    canAccessBulkTimeout = stateFromStores2;
  }
  let canAccessBulkRole = canAccessBulkTimeout;
  if (canAccessBulkTimeout) {
    canAccessBulkRole = stateFromStoresObject.role;
  }
  let canAccessBulkKick = canAccessBulkTimeout;
  if (canAccessBulkTimeout) {
    canAccessBulkKick = stateFromStoresObject.kick;
  }
  if (canAccessBulkTimeout) {
    canAccessBulkTimeout = stateFromStoresObject.timeout;
  }
  let canSelectAnyMember = canAccessBulkRole;
  if (!canAccessBulkRole) {
    canSelectAnyMember = canAccessBulkKick;
  }
  if (!canSelectAnyMember) {
    canSelectAnyMember = canAccessBulkTimeout;
  }
  let canAccessBulkActions = canAccessBulkBan;
  if (!canAccessBulkBan) {
    canAccessBulkActions = canSelectAnyMember;
  }
  return {
    canAccessBulkActions,
    canAccessBulkBan,
    canAccessBulkRole,
    canAccessBulkKick,
    canAccessBulkTimeout,
    canSelectAnyMember,
  };
}
