// === Module 20882: Disconnect ===

// Module 20882 (Disconnect)
import CallsUtils from "CallsUtils" /* 9228 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 20883 */;
import ChannelStore from "ChannelStore" /* 5035 */;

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