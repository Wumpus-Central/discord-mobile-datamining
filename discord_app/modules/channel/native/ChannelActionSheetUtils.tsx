// === Module 11501: ChannelActionSheetUtils ===

// Module 11501 (ChannelActionSheetUtils)
import ToastUtils from "ToastUtils" /* 5725 */;
import ChannelUtils from "ChannelUtils" /* 6802 */;
import ClipboardUtils from "ClipboardUtils" /* 7539 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/native/ChannelActionSheetUtils.tsx");

export function copyGuildChannelOrThreadLink(guild_id, id) {
  const channelPermalink = ChannelUtils.getChannelPermalink(guild_id, id);
  ClipboardUtils.copy(channelPermalink);
  ToastUtils.presentLinkCopied();
}