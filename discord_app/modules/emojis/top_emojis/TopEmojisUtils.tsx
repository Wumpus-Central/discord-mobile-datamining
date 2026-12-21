// === Module 11425: TopEmojisUtils ===

// Module 11425 (TopEmojisUtils)
import TopEmojisActionCreators from "TopEmojisActionCreators" /* 11426 */;
import UserStore from "UserStore" /* 1391 */;
import EmojiStore from "EmojiStore" /* 6185 */;
import TopEmojiStore from "TopEmojiStore" /* 6187 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/emojis/top_emojis/TopEmojisUtils.tsx");

export function maybeFetchTopEmojisByGuild(guildId) {
  if (null != guildId) {
    if (null != UserStore.getCurrentUser()) {
      const topEmojisMetadata = EmojiStore.getTopEmojisMetadata(guildId);
      if (null != topEmojisMetadata) {
        const topEmojisTTL = topEmojisMetadata.topEmojisTTL;
        if (null != topEmojisTTL) {
          const _Date = Date;
        }
      }
      if (!TopEmojiStore.getIsFetching(guildId)) {
        const topEmojis = TopEmojisActionCreators.fetchTopEmojis(guildId);
      }
    }
  }
}