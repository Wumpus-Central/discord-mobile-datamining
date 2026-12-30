// === Module 11360: ChannelActionSheetUtils ===

// Module 11360 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 6014 */;
import ToastUtils from "ToastUtils" /* 6116 */;
import ClipboardUtils from "ClipboardUtils" /* 7869 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/native/ChannelActionSheetUtils.tsx");

export function copyGuildChannelOrThreadLink(guild_id, id) {
  const channelPermalink = ChannelUtils.getChannelPermalink(guild_id, id);
  ClipboardUtils.copy(channelPermalink);
  ToastUtils.presentLinkCopied();
}