// discord_app/modules/routing/RouteUtils.tsx
import RouteConstants from "RouteConstants.tsx";
import ChannelConstants from "../channel/ChannelConstants.tsx";
import PseudoGuildLookup from "../pseudo_guilds/PseudoGuildLookup.tsx";
import RouteParam from "RouteParam.tsx";
import size from "../../../_runtime/metro/00002__.js";

const PSEUDO_GUILD_IDS = RouteConstants.PSEUDO_GUILD_IDS;
const isStaticChannelRoute = ChannelConstants.isStaticChannelRoute;
const re4 = /^\d+$/;
const result = size.fileFinishedImporting("modules/routing/RouteUtils.tsx");

export const RouteParam = RouteParam.RouteParam;
export function isPseudoGuildId(guildId) {
  let hasItem = PSEUDO_GUILD_IDS.includes(guildId);
  if (!hasItem) {
    hasItem = PseudoGuildLookup.isPseudoGuildViewId(guildId);
  }
  return hasItem;
}
export function isValidGuildId(guildId) {
  if (null == guildId) {
    return tmp;
  } else {
    let obj = require;
    let pseudoGuild = dependencyMap;
    if (obj2.isPseudoGuildViewId(guildId)) {
      obj = obj(5187);
      pseudoGuild = obj.getPseudoGuild(guildId);
      let isMatch = null != pseudoGuild;
    } else {
      let hasItem = PSEUDO_GUILD_IDS.includes(guildId);
      if (!hasItem) {
        hasItem = obj(5187).isPseudoGuildViewId(guildId);
        const objResult = obj(5187);
      }
      isMatch = hasItem;
      if (!isMatch) {
        isMatch = re4.test(guildId);
      }
    }
    obj2 = PseudoGuildLookup;
  }
}
export function isValidChannelId(channelId) {
  let tmp = null == channelId;
  if (!tmp) {
    let isMatch = re4.test(channelId);
    if (!isMatch) {
      isMatch = isStaticChannelRoute(channelId);
    }
    tmp = isMatch;
  }
  return tmp;
}
