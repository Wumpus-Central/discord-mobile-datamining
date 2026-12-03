// === Module 21039: Disconnect ===

// Module 21039 (Disconnect)
import CallsUtils from "CallsUtils" /* 9192 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21040 */;
import ChannelStore from "ChannelStore" /* 5003 */;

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