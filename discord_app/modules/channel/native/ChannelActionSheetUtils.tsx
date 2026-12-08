// === Module 10815: ChannelActionSheetUtils ===

// Module 10815 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5798 */;
import ToastUtils from "ToastUtils" /* 5901 */;
import ClipboardUtils from "ClipboardUtils" /* 7647 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/native/ChannelActionSheetUtils.tsx");

export function copyGuildChannelOrThreadLink(guild_id, id) {
  const channelPermalink = ChannelUtils.getChannelPermalink(guild_id, id);
  ClipboardUtils.copy(channelPermalink);
  ToastUtils.presentLinkCopied();
}