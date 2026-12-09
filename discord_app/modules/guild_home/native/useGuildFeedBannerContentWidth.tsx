// discord_app/modules/guild_home/native/useGuildFeedBannerContentWidth.tsx
import useChatWidthDefault from "../../chat/native/useChatWidth.tsx";
import GuildFeedConstants from "GuildFeedConstants.tsx";
import size from "../../../../_runtime/metro/00002__.js";

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
}
