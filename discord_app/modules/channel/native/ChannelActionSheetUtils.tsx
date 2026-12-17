// === Module 10990: ChannelActionSheetUtils ===

// Module 10990 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5934 */;
import ToastUtils from "ToastUtils" /* 6036 */;
import ClipboardUtils from "ClipboardUtils" /* 7786 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/native/ChannelActionSheetUtils.tsx");

export function copyGuildChannelOrThreadLink(guild_id, id) {
  const channelPermalink = ChannelUtils.getChannelPermalink(guild_id, id);
  ClipboardUtils.copy(channelPermalink);
  ToastUtils.presentLinkCopied();
}