// === Module 13590: openAppChannelToChat ===

// Module 13590 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5710 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 8998 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  transitionToChannel.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};