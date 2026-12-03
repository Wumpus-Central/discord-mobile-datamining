// === Module 10651: ChannelActionSheetUtils ===

// Module 10651 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5759 */;
import ToastUtils from "ToastUtils" /* 5860 */;
import ClipboardUtils from "ClipboardUtils" /* 7602 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/native/ChannelActionSheetUtils.tsx");

export function copyGuildChannelOrThreadLink(guild_id, id) {
  const channelPermalink = ChannelUtils.getChannelPermalink(guild_id, id);
  ClipboardUtils.copy(channelPermalink);
  ToastUtils.presentLinkCopied();
}