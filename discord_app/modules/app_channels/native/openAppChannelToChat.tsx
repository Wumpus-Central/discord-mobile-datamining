// === Module 14270: openAppChannelToChat ===

// Module 14270 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5963 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9305 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  transitionToChannel.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};