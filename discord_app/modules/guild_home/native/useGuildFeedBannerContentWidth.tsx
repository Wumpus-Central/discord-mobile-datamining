// === Module 19589: useGuildFeedBannerContentWidth ===

// Module 19589 (useGuildFeedBannerContentWidth)
import useChatWidthDefault from "useChatWidth" /* 12574 */;
import GuildFeedConstants from "GuildFeedConstants" /* 19588 */;
import size from "module_2" /* 2 */;

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
};