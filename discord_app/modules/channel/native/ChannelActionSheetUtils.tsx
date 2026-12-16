// === Module 10978: ChannelActionSheetUtils ===

// Module 10978 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5918 */;
import ToastUtils from "ToastUtils" /* 6021 */;
import ClipboardUtils from "ClipboardUtils" /* 7771 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/native/ChannelActionSheetUtils.tsx");

export function copyGuildChannelOrThreadLink(guild_id, id) {
  const channelPermalink = ChannelUtils.getChannelPermalink(guild_id, id);
  ClipboardUtils.copy(channelPermalink);
  ToastUtils.presentLinkCopied();
}