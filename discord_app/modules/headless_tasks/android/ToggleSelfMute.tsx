// === Module 20951: ToggleSelfMute ===

// Module 20951 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 13350 */;
import useMuteStates from "useMuteStates" /* 13351 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 20947 */;
import ChannelStore from "ChannelStore" /* 5038 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/headless_tasks/android/ToggleSelfMute.tsx");

export default (channelId) => {
  channelId = channelId.channelId;
  return new Promise((arg0) => {
    closure_0 = arg0;
    HeadlessTaskUtilsDefault.awaitStorage(() => {
      const channel = ChannelStore.getChannel(channelId);
      const muteStates = useMuteStates.getMuteStates({ channel });
      VoiceActionUtils.createMuteHandler(muteStates).onPress();
      closure_0(true);
    });
  });
};