// discord_app/modules/conjure/settings/useConjureBotPermissionSettings.tsx
import BigFlagUtilsAll from "../../../../discord_common/js/shared/utils/BigFlagUtils.tsx";
import conjureAppInServer from "../projects/conjureAppInServer.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildRoleStore from "../../../stores/GuildRoleStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

require = fn;
const getGuildEveryoneRoleId = fn(5109).getGuildEveryoneRoleId;
const Permissions = fn(1071).Permissions;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/settings/useConjureBotPermissionSettings.tsx");

export default function useConjureBotPermissionSettings(arg0) {
  _require = arg0;
  items = [ConjureProjectStore];
  const items1 = [arg0];
  const stateFromStoresObject = require("initialize").useStateFromStoresObject(
    items,
    () => {
      const project = ConjureProjectStore.getProject(closure_0);
      const integrationStatus = ConjureProjectStore.getIntegrationStatus(closure_0);
      let install_scope;
      if (project != null) {
        install_scope = project.install_scope;
      }
      let tmp4 = null;
      if ("guild" === install_scope) {
        let guild_id = project.guild_id;
        if (guild_id == null) {
          guild_id = null;
        }
        tmp4 = guild_id;
      }
      const obj = { guildId: tmp4, requested: null, approved: null, unread: null };
      let prop;
      if (integrationStatus != null) {
        prop = integrationStatus.approvable_bot_permissions;
      }
      if (prop == null) {
        prop = null;
      }
      obj.requested = prop;
      let prop1;
      if (integrationStatus != null) {
        prop1 = integrationStatus.approved_bot_permissions;
      }
      if (prop1 == null) {
        prop1 = null;
      }
      obj.approved = prop1;
      obj.unread = null != project && null == integrationStatus;
      return obj;
    },
    items1,
  );
  const guildId = stateFromStoresObject.guildId;
  requested = stateFromStoresObject.requested;
  const approved = stateFromStoresObject.approved;
  const unread = stateFromStoresObject.unread;
  let obj = require("initialize");
  const items2 = [ConjureProjectStore, closure_8, closure_7, PermissionStore];
  const items3 = [guildId, arg0];
  const stateFromStoresObject1 = require("initialize").useStateFromStoresObject(
    items2,
    () => {
      let guild = null;
      if (null != guildId) {
        guild = GuildStore.getGuild(tmp);
      }
      const project = ConjureProjectStore.getProject(closure_0);
      let str;
      if (guild != null) {
        str = guild.name;
      }
      if (str == null) {
        str = "";
      }
      const obj = { serverName: str, canChange: null, heldFlags: null, everyoneFlags: null };
      let canResult = null != guild && null != project;
      if (canResult) {
        canResult = PermissionStore.can(Permissions.MANAGE_GUILD, guild);
      }
      if (canResult) {
        canResult = conjureAppInServer.canEditConjureProjectRole(project, guild);
      }
      obj.canChange = canResult;
      let guildPermissions = null;
      if (null != guild) {
        guildPermissions = PermissionStore.getGuildPermissions(guild);
      }
      obj.heldFlags = guildPermissions;
      let tmp12 = null;
      if (null != guild) {
        const role = GuildRoleStore.getRole(guild.id, getGuildEveryoneRoleId(guild));
        let permissions;
        if (role != null) {
          permissions = role.permissions;
        }
        if (permissions == null) {
          permissions = null;
        }
        tmp12 = permissions;
      }
      obj.everyoneFlags = tmp12;
      return obj;
    },
    items3,
  );
  const heldFlags = stateFromStoresObject1.heldFlags;
  const everyoneFlags = stateFromStoresObject1.everyoneFlags;
  const items4 = [arg0, unread];
  ({ serverName, canChange } = stateFromStoresObject1);
  const effect = heldFlags.useEffect(() => {
    closure_0 = async function _read() {
      await closure_2_0(closure_2_2[11]).getProject(c0);
      if (1 === tmp6) {
        c2 = 0;
        c0 = 3;
      } else if (arg0 === 1) {
        c0 = 3;
        throw value;
      } else if (arg0 !== 2) {
        c2 = 0;
      }
      return value;
    };
    if (unread) {
      (function read() {
        const self = this;
        const apply = closure_0.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })();
    }
  }, items4);
  const items5 = [requested, approved, heldFlags, everyoneFlags];
  const memo = heldFlags.useMemo(() => {
    if (null != requested) {
      if (null != approved) {
        let deserializer = guildId(requested[12]);
        let deserializeResult = deserializer.deserialize(tmp);
        closure_0 = deserializeResult;
        const deserializer2 = guildId(requested[12]);
        const deserializeResult1 = deserializer2.deserialize(tmp2);
        let obj = guildId(requested[12]);
        const str = guildId(requested[12]).combine(deserializeResult, deserializeResult1);
        const str1 = guildId(requested[12]).combine(deserializeResult, deserializeResult1).toString();
        const result = closure_0(requested[13]).conjureBotPermissionEntries(str1);
        return result.map((name) => {
          const permission = name.permission;
          const deserializer = BigFlagUtilsAll;
          deserializeResult = deserializer.deserialize(permission);
          const obj = {
            permission,
            name: name.name,
            allowed: BigFlagUtilsAll.has(deserializeResult1, deserializeResult),
            requested: null,
            held: null,
            everyoneHas: null,
          };
          obj.requested = BigFlagUtilsAll.has(deserializeResult, deserializeResult);
          let hasItem = null != heldFlags;
          if (hasItem) {
            hasItem = BigFlagUtilsAll.has(tmp4, deserializeResult);
            const tmpResult = BigFlagUtilsAll;
          }
          obj.held = hasItem;
          let tmp7 = null != everyoneFlags;
          if (tmp7) {
            let hasItem1 = BigFlagUtilsAll.has(everyoneFlags, deserializeResult);
            if (!hasItem1) {
              hasItem1 = BigFlagUtilsAll.has(everyoneFlags, Permissions.ADMINISTRATOR);
              const tmpResult4 = BigFlagUtilsAll;
            }
            tmp7 = hasItem1;
            const tmpResult3 = BigFlagUtilsAll;
          }
          obj.everyoneHas = tmp7;
          return obj;
        });
      }
    }
    return null;
  }, items5);
  const tmp5 = approved(heldFlags.useState(null), 2);
  closure_7 = tmp5[1];
  const tmp6 = approved(heldFlags.useState(false), 2);
  closure_8 = tmp6[1];
  _require = unread(function* (arg0, arg1) {
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp7 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c6 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_2 = tmp4;
            closure_1_7(deny);
            closure_1_8(false);
            c5 = 2;
            let result = deny;
            if (closure_1) {
              const obj4 = { allow: deny };
              let obj5 = obj4;
            } else {
              obj5 = { deny };
            }
            result = deny(requested[11]).updateConjureBotPermissions(result, obj5);
            c3 = 3;
            c6 = 1;
            const obj6 = deny(requested[11]);
          }
        } else if (1 === tmp8) {
          c5 = 0;
          closure_1_7(null);
          throw closure_4;
        } else {
          if (2 === tmp8) {
            c5 = 1;
            closure_1_8(true);
            c5 = 0;
            closure_1_7(null);
            c6 = 3;
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 !== 2) {
            c5 = 1;
          }
          c5 = 0;
          closure_1_7(null);
          c6 = 3;
          const obj = { value, done: true };
          return obj;
        }
      } catch (tmp24) {
        closure_4 = tmp24;
        if (tmp5 === c5) {
          c6 = tmp3;
          throw tmp24;
        } else if (tmp2 === tmp26) {
          c3 = tmp2;
        } else {
          c3 = tmp;
        }
      }
    }
  });
  const items6 = [arg0];
  const callback = heldFlags.useCallback(function (arg0, arg1) {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items6);
  let obj2 = require("initialize");
  const items7 = [ConjureProjectStore];
  const items8 = [arg0];
  let tmp8 = null;
  if (obj3.useStateFromStores(items7, () => null != ConjureProjectStore.getProject(closure_0), items8)) {
    tmp8 = null;
    if (null != guildId) {
      tmp8 = null;
      if (null != memo) {
        let obj4 = { settings: memo, serverName, canChange, changing: tmp5[0], failed: tmp6[0], setAllowed: callback };
        tmp8 = obj4;
      }
    }
  }
  return tmp8;
}
