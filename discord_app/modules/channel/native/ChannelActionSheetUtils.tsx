// === Module 10972: ChannelActionSheetUtils ===

// Module 10972 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5913 */;
import ToastUtils from "ToastUtils" /* 6016 */;
import ClipboardUtils from "ClipboardUtils" /* 7765 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/native/ChannelActionSheetUtils.tsx");

export function copyGuildChannelOrThreadLink(guild_id, id) {
  const channelPermalink = ChannelUtils.getChannelPermalink(guild_id, id);
  ClipboardUtils.copy(channelPermalink);
  ToastUtils.presentLinkCopied();
}