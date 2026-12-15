// === Module 19134: useGuildFeedBannerContentWidth ===

// Module 19134 (useGuildFeedBannerContentWidth)
import useChatWidthDefault from "useChatWidth" /* 11981 */;
import GuildFeedConstants from "GuildFeedConstants" /* 19133 */;
import size from "module_2" /* 2 */;

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
};