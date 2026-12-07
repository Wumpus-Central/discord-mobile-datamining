// === Module 10805: ChannelActionSheetUtils ===

// Module 10805 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5795 */;
import ToastUtils from "ToastUtils" /* 5898 */;
import ClipboardUtils from "ClipboardUtils" /* 7643 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/native/ChannelActionSheetUtils.tsx");

export function copyGuildChannelOrThreadLink(guild_id, id) {
  const channelPermalink = ChannelUtils.getChannelPermalink(guild_id, id);
  ClipboardUtils.copy(channelPermalink);
  ToastUtils.presentLinkCopied();
}