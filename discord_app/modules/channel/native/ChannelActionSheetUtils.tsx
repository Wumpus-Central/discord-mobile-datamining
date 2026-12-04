// === Module 10718: ChannelActionSheetUtils ===

// Module 10718 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5823 */;
import ToastUtils from "ToastUtils" /* 5924 */;
import ClipboardUtils from "ClipboardUtils" /* 7667 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/native/ChannelActionSheetUtils.tsx");

export function copyGuildChannelOrThreadLink(guild_id, id) {
  const channelPermalink = ChannelUtils.getChannelPermalink(guild_id, id);
  ClipboardUtils.copy(channelPermalink);
  ToastUtils.presentLinkCopied();
}