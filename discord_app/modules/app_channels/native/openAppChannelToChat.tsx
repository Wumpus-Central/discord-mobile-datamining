// === Module 13766: openAppChannelToChat ===

// Module 13766 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5751 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9046 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  transitionToChannel.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};