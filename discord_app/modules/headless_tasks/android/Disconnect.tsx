// === Module 21496: Disconnect ===

// Module 21496 (Disconnect)
import CallsUtils from "CallsUtils" /* 9496 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21497 */;
import ChannelStore from "ChannelStore" /* 5248 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/headless_tasks/android/Disconnect.tsx");

export default (channelId) => {
  channelId = channelId.channelId;
  return new Promise((arg0) => {
    closure_0 = arg0;
    HeadlessTaskUtilsDefault.awaitStorage(() => {
      const channel = ChannelStore.getChannel(channelId);
      if (null != channel) {
        CallsUtils.handleDisconnect(channel);
      }
      closure_0(true);
    });
  });
};