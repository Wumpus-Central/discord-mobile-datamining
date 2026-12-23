// === Module 12822: getSharedFrameDestination ===

// Module 12822 (getSharedFrameDestination)
import GuildRecord from "GuildRecord" /* 5266 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5551 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5579 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 11044 */;
import getFrameSurfaces from "getFrameSurfaces" /* 11197 */;
import findLoadedAppChannelDefault from "findLoadedAppChannel" /* 12823 */;
import GuildStore from "GuildStore" /* 5260 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7995 */;
import size from "module_2" /* 2 */;

const isGuildLurker = GuildRecord.isGuildLurker;
const result = size.fileFinishedImporting("modules/conjure/share/getSharedFrameDestination.tsx");

export default function getSharedFrameDestination(install_scope, id, channelId) {
  id = id.id;
  let guild_id = null;
  if ("guild" === install_scope.install_scope) {
    guild_id = install_scope.guild_id;
  }
  const publishStatus = ConjurePublishStatusStore.getPublishStatus(install_scope.id);
  let publishState;
  if (publishStatus != null) {
    publishState = publishStatus.publishState;
  }
  if (publishState == null) {
    publishState = null;
  }
  if (null != publishState) {
    let isConjureLiveResult = ConjurePublishTypes.isConjureLive(publishState);
  } else {
    const supported_surfaces1 = install_scope.supported_surfaces;
    let num;
    if (supported_surfaces1 != null) {
      num = supported_surfaces1.length;
    }
    if (num == null) {
      num = 0;
    }
    isConjureLiveResult = num > 0;
  }
  if (isConjureLiveResult) {
    if (null != guild_id) {
      if (install_scope.application_id === id) {
        const guild = GuildStore.getGuild(guild_id);
        if (null != guild) {
          if (!isGuildLurker(guild)) {
            const frameSurfaces = getFrameSurfaces.getFrameSurfaces(id);
            const supported_surfaces = install_scope.supported_surfaces;
            let hasItem;
            if (supported_surfaces != null) {
              hasItem = supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL);
            }
            if (hasItem) {
              if (frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL)) {
                const tmp12 = findLoadedAppChannelDefault(guild_id, id, channelId.channelId);
                channelId = undefined;
                if (tmp12 != null) {
                  channelId = tmp12.channelId;
                }
                if (channelId == null) {
                  channelId = null;
                }
                if (null != channelId) {
                  const obj3 = { guildId: guild_id, channelId };
                  return obj3;
                }
              }
            }
            const supported_surfaces2 = install_scope.supported_surfaces;
            let hasItem1;
            if (supported_surfaces2 != null) {
              hasItem1 = supported_surfaces2.includes(ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY);
            }
            let tmp15 = null;
            if (hasItem1) {
              tmp15 = null;
              if (frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN)) {
                const obj4 = { guildId: guild_id, channelId: null };
                tmp15 = obj4;
              }
            }
            return tmp15;
          }
        }
        return null;
      }
    }
  }
  return null;
};