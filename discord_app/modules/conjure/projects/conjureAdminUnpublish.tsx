// discord_app/modules/conjure/projects/conjureAdminUnpublish.tsx
import conjureAppInServer from "conjureAppInServer.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import UserProfileStore from "../../user_profile/UserProfileStore.tsx";
import GuildChannelStore from "../../../stores/GuildChannelStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureProjectStore from "ConjureProjectStore.tsx";

const require = globalThis.__r;

require = fn;
let closure_12 = async function _loadBotServers(arg0) {
  await require("UserActionCreators").fetchProfile(closure_0, { withMutualGuilds: true });
  if (1 === tmp6) {
    c3 = 0;
    c1 = 3;
  } else if (arg0 === 1) {
    c1 = 3;
    throw value;
  } else if (arg0 !== 2) {
    c3 = 0;
  }
  return value;
};
const isProjectOwner = fn(5550).isProjectOwner;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/projects/conjureAdminUnpublish.tsx");

export function conjureAdminUnpublishTarget(project, removeTarget) {
  let tmp = null;
  if (null != removeTarget) {
    tmp = null;
    if (removeTarget.canRemoveBot) {
      tmp = null;
      if (!isProjectOwner(project)) {
        tmp = removeTarget;
      }
    }
  }
  return tmp;
}
export function useConjureAdminUnpublishLookup(id) {
  _require = id;
  items = [
    ConjureProjectStore,
    UserStore,
    GuildStore,
    GuildChannelStore,
    ApplicationStore,
    UserProfileStore,
    PermissionStore,
  ];
  const items1 = [id];
  stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      let project = null;
      if (null != closure_0) {
        project = ConjureProjectStore.getProject(tmp);
      }
      let guild_id;
      if (project != null) {
        guild_id = project.guild_id;
      }
      let guild = null;
      if (null != guild_id) {
        guild = GuildStore.getGuild(project.guild_id);
      }
      let tmp7 = null;
      if (null != project) {
        tmp7 = null;
        if (null != guild) {
          tmp7 = null;
          if (!isProjectOwner(project)) {
            const supported_surfaces = project.supported_surfaces;
            let num;
            if (supported_surfaces != null) {
              num = supported_surfaces.length;
            }
            if (num == null) {
              num = 0;
            }
            tmp7 = null;
            if (0 !== num) {
              tmp7 = null;
              if ("in_server" !== obj.readConjureAppServerPresence(project)) {
                const result = conjureAppInServer.conjureProductionBotUserId(project);
                let tmp13 = null;
                if (null == UserProfileStore.getMutualGuilds(result)) {
                  let tmp14 = null;
                  if (tmp9Result2.canRemoveConjureBot(guild, result)) {
                    tmp14 = result;
                  }
                  tmp13 = tmp14;
                  tmp9Result2 = conjureAppInServer;
                }
                tmp7 = tmp13;
                const tmp9Result = conjureAppInServer;
              }
              obj = conjureAppInServer;
            }
          }
        }
      }
      return tmp7;
    },
    items1,
  );
  const items2 = [stateFromStores];
  const effect = noop.useEffect(() => {
    if (null != conjureRemoveTarget) {
      (function loadBotServers() {
        const self = this;
        const apply = closure_1_12.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })(tmp);
    }
  }, items2);
}
export function useConjureAdminUnpublishTarget(id) {
  _require = id;
  closure_129_0 = id;
  items = [
    ConjureProjectStore,
    UserStore,
    GuildStore,
    GuildChannelStore,
    ApplicationStore,
    UserProfileStore,
    PermissionStore,
  ];
  const items1 = [id];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      let project = null;
      if (null != closure_0) {
        project = ConjureProjectStore.getProject(tmp);
      }
      let guild_id;
      if (project != null) {
        guild_id = project.guild_id;
      }
      let guild = null;
      if (null != guild_id) {
        guild = GuildStore.getGuild(project.guild_id);
      }
      let tmp7 = null;
      if (null != project) {
        tmp7 = null;
        if (null != guild) {
          tmp7 = null;
          if (!isProjectOwner(project)) {
            const supported_surfaces = project.supported_surfaces;
            let num;
            if (supported_surfaces != null) {
              num = supported_surfaces.length;
            }
            if (num == null) {
              num = 0;
            }
            tmp7 = null;
            if (0 !== num) {
              tmp7 = null;
              if ("in_server" !== obj.readConjureAppServerPresence(project)) {
                const result = conjureAppInServer.conjureProductionBotUserId(project);
                let tmp13 = null;
                if (null == UserProfileStore.getMutualGuilds(result)) {
                  let tmp14 = null;
                  if (tmp9Result2.canRemoveConjureBot(guild, result)) {
                    tmp14 = result;
                  }
                  tmp13 = tmp14;
                  tmp9Result2 = conjureAppInServer;
                }
                tmp7 = tmp13;
                const tmp9Result = conjureAppInServer;
              }
              obj = conjureAppInServer;
            }
          }
        }
      }
      return tmp7;
    },
    items1,
  );
  closure_129_1 = stateFromStores;
  const items2 = [stateFromStores];
  const effect = noop.useEffect(() => {
    if (null != conjureRemoveTarget) {
      (function loadBotServers() {
        const self = this;
        const apply = closure_1_12.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })(tmp);
    }
  }, items2);
  let obj = require("initialize");
  conjureRemoveTarget = require("conjureRemoveApp").useConjureRemoveTarget(id);
  const obj2 = require("conjureRemoveApp");
  const items3 = [ConjureProjectStore];
  const items4 = [id, conjureRemoveTarget];
  return require("initialize").useStateFromStores(
    items3,
    () => {
      let project = null;
      if (null != closure_0) {
        project = ConjureProjectStore.getProject(tmp);
      }
      let tmp4 = null;
      if (null != project) {
        let tmp6 = null;
        if (null != conjureRemoveTarget) {
          tmp6 = null;
          if (conjureRemoveTarget.canRemoveBot) {
            tmp6 = null;
            if (!isProjectOwner(project)) {
              tmp6 = conjureRemoveTarget;
            }
          }
        }
        tmp4 = tmp6;
      }
      return tmp4;
    },
    items4,
  );
}
