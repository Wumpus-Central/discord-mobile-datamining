// === Module 19036: useGuildFeedBannerContentWidth ===

// Module 19036 (useGuildFeedBannerContentWidth)
import useChatWidthDefault from "useChatWidth" /* 11909 */;
import GuildFeedConstants from "GuildFeedConstants" /* 19035 */;
import size from "module_2" /* 2 */;

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
};