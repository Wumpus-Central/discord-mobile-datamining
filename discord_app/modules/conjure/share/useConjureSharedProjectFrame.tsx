// discord_app/modules/conjure/share/useConjureSharedProjectFrame.tsx
import GuildRecord from "../../../records/GuildRecord.tsx";
import utils_FunctionUtils from "../../../../discord_common/js/shared/utils/FunctionUtils.tsx";
import openFrameDefault from "../../frames/openFrame.tsx";
import findLoadedAppChannelDefault from "../shared/findLoadedAppChannel.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const require = globalThis.__r;

function useSharedFrameDestination(project, application, channelId) {
  _require = channelId;
  const id = application.id;
  let guild_id = null;
  if ("guild" === project.install_scope) {
    guild_id = project.guild_id;
  }
  let tmp2 = id(guild_id[4])(project);
  items = [GuildStore];
  const items1 = [guild_id];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      const guild = GuildStore.getGuild(guild_id);
      let tmp2 = null != guild;
      if (tmp2) {
        tmp2 = !isGuildLurker(guild);
      }
      return tmp2;
    },
    items1,
  );
  const obj = require("initialize");
  const frameSurfaces = require("getFrameSurfaces").getFrameSurfaces(application);
  const supported_surfaces = project.supported_surfaces;
  let hasItem;
  if (supported_surfaces != null) {
    hasItem = supported_surfaces.includes(tmp4(tmp[7]).ConjureSupportedSurface.ACTIVITY);
  }
  if (hasItem) {
    hasItem = frameSurfaces.has(tmp4(tmp[8]).EmbeddedSurfaceType.MAIN);
  }
  let hasItem2 = !hasItem;
  if (!hasItem) {
    const supported_surfaces2 = project.supported_surfaces;
    let hasItem1;
    if (supported_surfaces2 != null) {
      hasItem1 = supported_surfaces2.includes(tmp4(tmp[7]).ConjureSupportedSurface.APP_CHANNEL);
    }
    hasItem2 = hasItem1;
  }
  if (hasItem2) {
    hasItem2 = frameSurfaces.has(tmp4(tmp[8]).EmbeddedSurfaceType.APP_CHANNEL);
  }
  const obj2 = require("getFrameSurfaces");
  const items2 = [hasItem2, PermissionStore];
  const items3 = [hasItem2, stateFromStores, guild_id, id, channelId.channelId];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items2,
    () => {
      let tmp = null;
      if (hasItem2) {
        tmp = null;
        if (stateFromStores) {
          tmp = null;
          if (null != guild_id) {
            const tmp8 = findLoadedAppChannelDefault(tmp3, id, channelId.channelId);
            channelId = undefined;
            if (tmp8 != null) {
              channelId = tmp8.channelId;
            }
            if (channelId == null) {
              channelId = null;
            }
            tmp = channelId;
          }
        }
      }
      return tmp;
    },
    items3,
  );
  let tmp10 = null;
  if (tmp2) {
    tmp10 = null;
    if (stateFromStores) {
      tmp10 = null;
      if (null != guild_id) {
        tmp10 = null;
        if (project.application_id === id) {
          if (hasItem) {
            const obj3 = { guildId: guild_id, channelId: stateFromStores1 };
            tmp10 = obj3;
          } else {
            tmp10 = null;
          }
        }
      }
    }
  }
  return tmp10;
}
const isGuildLurker = GuildRecord.isGuildLurker;
const result = size.fileFinishedImporting("modules/conjure/share/useConjureSharedProjectFrame.tsx");

export default function useConjureSharedProjectFrame(project, application, channelId) {
  const tmp = useSharedFrameDestination(project, application, channelId);
  if (null == tmp) {
    return null;
  } else {
    ({ channelId: dependencyMap, guildId: isGuildLurker } = tmp);
    return () => {
      const obj = { applicationId: application.id, channel: null, launch: null };
      let tmp4 = null;
      if (null != dependencyMap) {
        const obj2 = { guildId, channelId: tmp3 };
        tmp4 = obj2;
      }
      obj.channel = tmp4;
      channelId = channelId.channelId;
      obj.launch = { entry: "share", sourceChannelId: channelId, sourceGuildId: channelId.guildId };
      const tmp2 = openFrameDefault;
      utils_FunctionUtils.ignoreErrors(tmp2(obj).launched);
    };
  }
}
export { useSharedFrameDestination };
