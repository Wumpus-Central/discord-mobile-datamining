// === Module 19048: useGuildFeedBannerContentWidth ===

// Module 19048 (useGuildFeedBannerContentWidth)
import useChatWidthDefault from "useChatWidth" /* 11911 */;
import GuildFeedConstants from "GuildFeedConstants" /* 19047 */;
import size from "module_2" /* 2 */;

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
};