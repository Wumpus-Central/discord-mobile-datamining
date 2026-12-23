// === Module 11336: ChannelActionSheetUtils ===

// Module 11336 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 6011 */;
import ToastUtils from "ToastUtils" /* 6113 */;
import ClipboardUtils from "ClipboardUtils" /* 7866 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/native/ChannelActionSheetUtils.tsx");

export function copyGuildChannelOrThreadLink(guild_id, id) {
  const channelPermalink = ChannelUtils.getChannelPermalink(guild_id, id);
  ClipboardUtils.copy(channelPermalink);
  ToastUtils.presentLinkCopied();
}