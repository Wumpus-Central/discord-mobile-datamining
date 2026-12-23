// === Module 5568: RouteUtils ===

// Module 5568 (RouteUtils)
import RouteConstants from "RouteConstants" /* 1072 */;
import ChannelConstants from "ChannelConstants" /* 5254 */;
import PseudoGuildLookup from "PseudoGuildLookup" /* 5268 */;
import RouteParam from "RouteParam" /* 5569 */;
import size from "module_2" /* 2 */;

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
      obj = obj(5268);
      pseudoGuild = obj.getPseudoGuild(guildId);
      let isMatch = null != pseudoGuild;
    } else {
      let hasItem = PSEUDO_GUILD_IDS.includes(guildId);
      if (!hasItem) {
        hasItem = obj(5268).isPseudoGuildViewId(guildId);
        const objResult = obj(5268);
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