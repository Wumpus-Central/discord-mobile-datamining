// === Module 8546: GuildSpaceSystemMessage ===

// Module 8546 (GuildSpaceSystemMessage)
import GlobalUtils from "GlobalUtils" /* 1256 */;
import _modDef2775 from "module_2775" /* 2775 */;
import formatUsernameOnClickDefault from "formatUsernameOnClick" /* 8367 */;
import GuildSpaceLeaderboardSystemMessage from "GuildSpaceLeaderboardSystemMessage" /* 8547 */;
import GuildSpaceMusicSystemMessage from "GuildSpaceMusicSystemMessage" /* 8549 */;
import _slicedToArray from "module_32" /* 32 */;
import ChannelStore from "ChannelStore" /* 5003 */;
import UserStore from "UserStore" /* 1388 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/messages/native/renderer/system_messages/GuildSpaceSystemMessage.tsx");

export function createGuildSpaceSystemMessage(message) {
  const guildSpaceData = message.message.guildSpaceData;
  let whiteboard_busy;
  if (guildSpaceData != null) {
    whiteboard_busy = guildSpaceData.whiteboard_busy;
  }
  if (null != whiteboard_busy) {
    ({ message, roleStyle } = message);
    const sampled_user_ids = whiteboard_busy.sampled_user_ids;
    const mapped = sampled_user_ids.map((item) => user.getUser(item));
    let string = require;
    let merged = dependencyMap;
    const found = mapped.filter(GlobalUtils.isNotNullish);
    const substr = found.slice(0, 2);
    const diff = whiteboard_busy.connected_user_count - substr.length;
    if (0 !== substr.length) {
      if (diff > 0) {
        const channel = ChannelStore.getChannel(message.channel_id);
        [tmp21, tmp22] = substr;
        const tmp20 = _slicedToArray(substr, 2);
        const userAuthorWithProcessedColor = string(8365).getUserAuthorWithProcessedColor(tmp21, channel);
        const stringResult = string(8365);
        const userAuthorWithProcessedColor1 = string(8365).getUserAuthorWithProcessedColor(tmp22, channel);
        const intl2 = string(1112).intl;
        let tmp14 = importDefault;
        const obj3 = { displayCount: substr.length, username: userAuthorWithProcessedColor.nick, usernameOnClick: null, username2: null, username2OnClick: null, additionalCount: null };
        const obj4 = { userId: tmp21.id, message, author: userAuthorWithProcessedColor, roleStyle };
        obj3.usernameOnClick = formatUsernameOnClickDefault(obj4);
        obj3.username2 = userAuthorWithProcessedColor1.nick;
        let tmp11;
        if (null != tmp22) {
          const obj5 = { userId: tmp22.id, message, author: userAuthorWithProcessedColor1, roleStyle };
          tmp11 = tmp14(8367)(obj5);
        }
        obj3.username2OnClick = tmp11;
        obj3.additionalCount = diff;
        let formatToPartsResult = intl2.formatToParts(_modDef2775.zUiZPF, obj3);
        const stringResult1 = string(8365);
      }
      const obj6 = { content: formatToPartsResult };
      merged = Object.assign(tmp14(8369)(message));
    }
    const intl = string(1112).intl;
    string = intl.string;
    formatToPartsResult = string(_modDef2775.Sxxqdx);
    tmp14 = importDefault;
  } else {
    const guildSpaceData3 = message.message.guildSpaceData;
    let leaderboard;
    if (guildSpaceData3 != null) {
      leaderboard = guildSpaceData3.leaderboard;
    }
    if (null != leaderboard) {
      let guildSpaceLeaderboardSystemMessage = GuildSpaceLeaderboardSystemMessage.createGuildSpaceLeaderboardSystemMessage(message);
    } else {
      const guildSpaceData2 = message.message.guildSpaceData;
      let music;
      if (guildSpaceData2 != null) {
        music = guildSpaceData2.music;
      }
      guildSpaceLeaderboardSystemMessage = null;
      if (null != music) {
        guildSpaceLeaderboardSystemMessage = GuildSpaceMusicSystemMessage.createGuildSpaceMusicSystemMessage(message);
      }
    }
    return guildSpaceLeaderboardSystemMessage;
  }
}