// === Module 14368: openAppChannelToChat ===

// Module 14368 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5966 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9308 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  transitionToChannel.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};