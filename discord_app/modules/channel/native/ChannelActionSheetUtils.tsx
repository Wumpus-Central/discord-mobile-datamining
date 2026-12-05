// === Module 10769: ChannelActionSheetUtils ===

// Module 10769 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5794 */;
import ToastUtils from "ToastUtils" /* 5897 */;
import ClipboardUtils from "ClipboardUtils" /* 7642 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/native/ChannelActionSheetUtils.tsx");

export function copyGuildChannelOrThreadLink(guild_id, id) {
  const channelPermalink = ChannelUtils.getChannelPermalink(guild_id, id);
  ClipboardUtils.copy(channelPermalink);
  ToastUtils.presentLinkCopied();
}