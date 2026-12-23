// discord_app/modules/conjure/projects/conjureRemoveApp.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import ConjureProjectTypes from "ConjureProjectTypes.tsx";
import useChannelName from "../../channel/useChannelName.tsx";
import GuildActionCreatorsDefault from "../../../actions/GuildActionCreators.tsx";
import conjureAppInServer from "conjureAppInServer.tsx";
import ConjurePublishTypes from "../publish/ConjurePublishTypes.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import UserProfileStore from "../../user_profile/UserProfileStore.tsx";
import GuildChannelStore from "../../../stores/GuildChannelStore.tsx";
import GuildMemberStore from "../../../stores/GuildMemberStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import RelationshipStore from "../../../stores/RelationshipStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjurePublishStatusStore from "../publish/ConjurePublishStatusStore.tsx";
import ConjureProjectStore from "ConjureProjectStore.tsx";

const require = globalThis.__r;

require = fn;
function readConjureRemoveTarget(project) {
  let guild_id = arg1;
  if (arg1 === undefined) {
    guild_id = project.guild_id;
  }
  let found;
  let guild = null;
  if (null != guild_id) {
    guild = GuildStore.getGuild(guild_id);
  }
  if (null != guild) {
    let tmp5 = guild.id === project.guild_id;
    if (tmp5) {
      tmp5 = "in_server" === found(8024).readConjureAppServerPresence(project);
      const obj = found(8024);
    }
    if (tmp5) {
      const result = found(8024).findConjureAppChannels(guild.id, project.application_id);
      found = result.filter((item) => PermissionStore.can(constants.MANAGE_CHANNELS, item));
      const obj5 = {
        projectName: project.name,
        appName: null,
        previewAppName: null,
        guildId: null,
        guildName: null,
        channelNames: null,
        keptChannelNames: null,
        canRemoveBot: null,
        canRemovePreviewBot: null,
      };
      const application = ApplicationStore.getApplication(project.application_id);
      let name;
      if (application != null) {
        name = application.name;
      }
      if (name == null) {
        name = project.name;
      }
      obj5.appName = name;
      let tmp10 = null;
      if (null != project.preview_application_id) {
        tmp10 = null;
        if (guild.id === project.guild_id) {
          const application1 = ApplicationStore.getApplication(project.preview_application_id);
          let name1;
          if (application1 != null) {
            name1 = application1.name;
          }
          if (name1 == null) {
            const _HermesInternal = HermesInternal;
            name1 = "" + project.name + " (Preview)";
          }
          tmp10 = name1;
        }
      }
      obj5.previewAppName = tmp10;
      ({ id: obj3.guildId, name: obj3.guildName } = guild);
      obj5.channelNames = found.map(channelName);
      const found1 = result.filter((item) => !found.includes(item));
      obj5.keptChannelNames = found1.map(channelName);
      const obj2 = found(8024);
      const tmp6Result = found(8024);
      obj5.canRemoveBot = tmp6Result.canRemoveConjureBot(guild, found(8024).conjureProductionBotUserId(project));
      let canRemoveConjureBotResult = null == project.preview_application_id;
      if (!canRemoveConjureBotResult) {
        const tmp6Result5 = tmp6(8024);
        canRemoveConjureBotResult = tmp6Result5.canRemoveConjureBot(guild, tmp6(8024).conjurePreviewBotUserId(project));
        const tmp6Result6 = tmp6(8024);
      }
      obj5.canRemovePreviewBot = canRemoveConjureBotResult;
      return obj5;
    }
  }
  return null;
}
function channelName(channel) {
  return useChannelName.computeChannelName(channel, UserStore, RelationshipStore);
}
const isProjectOwner = fn(5552).isProjectOwner;
const Permissions = fn(1071).Permissions;
let items = [
  ConjureProjectStore,
  GuildStore,
  GuildChannelStore,
  GuildMemberStore,
  UserProfileStore,
  ApplicationStore,
  PermissionStore,
  UserStore,
  RelationshipStore,
];
let closure_17 = [];
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/projects/conjureRemoveApp.tsx");

export { readConjureRemoveTarget };
export function useConjureRemoveTarget(id) {
  _require = id;
  closure_129_0 = id;
  items = [ConjureProjectStore, ApplicationStore, GuildMemberStore, GuildStore];
  let items1 = [id];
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
      if (null != project) {
        if (null != guild_id) {
          if (null != GuildStore.getGuild(guild_id)) {
            items = [conjureAppInServer.conjureProductionBotUserId(project)];
            items[1] = conjureAppInServer.conjurePreviewBotUserId(project);
            const found = items.filter((item) => {
              let tmp = null != item;
              if (tmp) {
                tmp = null == member.getMember(guild_id, item);
              }
              return tmp;
            });
            if (found.length > 0) {
              const obj = { guildId: guild_id, botUserIds: found };
              const items1 = [obj];
              let tmp5 = items1;
            } else {
              tmp5 = closure_17;
            }
            return tmp5;
          }
        }
      }
      return closure_17;
    },
    items1,
    require("apply").isEqual,
  );
  closure_129_1 = stateFromStores;
  const items2 = [stateFromStores];
  const effect = noop.useEffect(() => {
    const iter = dependencyMap[Symbol.iterator]();
    while (iter !== undefined) {
      ({ guildId, botUserIds } = nextResult);
      let obj = GuildActionCreatorsDefault;
      let membersById = obj.requestMembersById(guildId, botUserIds, false);
      continue;
    }
    nextResult = iter.next();
  }, items2);
  let obj = require("initialize");
  const items3 = [id];
  return require("initialize").useStateFromStores(
    items,
    () => {
      let project = null;
      if (null != closure_0) {
        project = ConjureProjectStore.getProject(tmp);
      }
      let tmp4 = null;
      if (null != project) {
        tmp4 = readConjureRemoveTarget(project);
      }
      return tmp4;
    },
    items3,
    require("apply").isEqual,
  );
}
export function conjureDeleteProjectItems(target) {
  items = [{ key: "project", kind: "project", label: target.projectName }];
  const iter = target.channelNames[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let obj2 = { key: null, kind: "channel", label: null };
    let _HermesInternal = HermesInternal;
    obj2.key = "channel:" + nextResult;
    let _HermesInternal2 = HermesInternal;
    obj2.label = "#" + nextResult;
    let arr = items.push(obj2);
    continue;
  }
  const tmp3 = (function conjurePreviewAppItem(previewAppName) {
    previewAppName = previewAppName.previewAppName;
    let tmp = null;
    if (null != previewAppName) {
      const obj = { key: "preview-app", kind: "app", label: previewAppName };
      tmp = obj;
    }
    return tmp;
  })(target);
  if (null != tmp3) {
    items.push(tmp3);
  }
  return items;
}
export function conjureRemoveAppKeptChannels(target) {
  const keptChannelNames = target.keptChannelNames;
  if (0 === keptChannelNames.length) {
    return null;
  } else {
    const _Intl = Intl;
    const listFormat = new Intl.ListFormat(util.intl.currentLocale, { type: "conjunction" });
    const intl = util.intl;
    const obj = { channels: listFormat.format(keptChannelNames.map((item) => "#" + item)) };
    return intl.formatToPlainString(_modDef4499.pE4Cec, obj);
  }
}
export function conjureTitleWithAppTag(arg0) {
  return arg0;
}
export function conjureDeleteProjectBody(target) {
  ({ appName, guildName } = target);
  const intl = util.intl;
  return intl.formatToPlainString(_modDef4499["9CvVB9"], { app, server });
}
export function conjureUnpublishAppBody(project) {
  if ("guild" === project.install_scope) {
    const intl2 = util.intl;
    return intl2.string(_modDef4499["6upWvS"]);
  } else {
    const supported_surfaces = project.supported_surfaces;
    let hasItem;
    if (supported_surfaces != null) {
      hasItem = supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET);
    }
    const intl = util.intl;
    if (true === hasItem) {
      let wve4kB = _modDef4499["2v0NoQ"];
    } else {
      wve4kB = _modDef4499.wve4kB;
    }
    return intl.string(wve4kB);
  }
}
export function isPublishedConjureUserApp(install_scope, publishStatus) {
  let isConjureLiveResult = "user" === install_scope.install_scope;
  if (isConjureLiveResult) {
    isConjureLiveResult = null != publishStatus;
  }
  if (isConjureLiveResult) {
    isConjureLiveResult = ConjurePublishTypes.isConjureLive(publishStatus.publishState);
  }
  return isConjureLiveResult;
}
export function useIsOwnedConjureServerApp(arg0) {
  _require = arg0;
  items = [ConjureProjectStore];
  const items1 = [arg0];
  return require("initialize").useStateFromStores(
    items,
    () => {
      let project = null;
      if (null != closure_0) {
        project = ConjureProjectStore.getProject(tmp);
      }
      let tmp4 = null != project;
      if (tmp4) {
        tmp4 = isProjectOwner(project);
      }
      if (tmp4) {
        tmp4 = "guild" === project.install_scope;
      }
      return tmp4;
    },
    items1,
  );
}
export function useIsPublishedConjureUserApp(arg0) {
  _require = arg0;
  items = [ConjureProjectStore, ConjurePublishStatusStore];
  const items1 = [arg0];
  return require("initialize").useStateFromStores(
    items,
    () => {
      let project = null;
      if (null != closure_0) {
        project = ConjureProjectStore.getProject(tmp);
      }
      let tmp4 = null != project;
      if (tmp4) {
        const publishStatus = ConjurePublishStatusStore.getPublishStatus(project.id);
        let isConjureLiveResult = "user" === project.install_scope && null != publishStatus;
        if (isConjureLiveResult) {
          isConjureLiveResult = ConjurePublishTypes.isConjureLive(publishStatus.publishState);
        }
        tmp4 = isConjureLiveResult;
      }
      return tmp4;
    },
    items1,
  );
}
