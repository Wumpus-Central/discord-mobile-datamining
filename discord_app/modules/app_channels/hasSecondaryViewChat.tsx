// === Module 11611: hasSecondaryViewChat ===

// Module 11611 (hasSecondaryViewChat)
import Constants from "Constants" /* 1071 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import ChannelRecord from "ChannelRecord" /* 5253 */;
import conjureDMAppChannel from "conjureDMAppChannel" /* 7908 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import size from "module_2" /* 2 */;

const isChannelChatInSidebar = ChannelRecord.isChannelChatInSidebar;
const ChannelTypes = Constants.ChannelTypes;
const result = size.fileFinishedImporting("modules/app_channels/hasSecondaryViewChat.tsx");

export default function hasSecondaryViewChat(arg0) {
  const basicChannel = ChannelStore.getBasicChannel(arg0);
  if (null != basicChannel) {
    if (isChannelChatInSidebar(basicChannel.type)) {
      return true;
    } else if (basicChannel.type !== ChannelTypes.DM) {
      return false;
    }
  }
  if (!obj2.isAndroid()) {
    if (!tmp4Result.isIOS()) {
      return false;
    }
    tmp4Result = PlatformUtils;
  }
  const channel = ChannelStore.getChannel(arg0);
  let isDMAppChannelResult = null != channel;
  if (isDMAppChannelResult) {
    isDMAppChannelResult = conjureDMAppChannel.isDMAppChannel(channel);
    const tmp4Result2 = conjureDMAppChannel;
  }
  return isDMAppChannelResult;
};