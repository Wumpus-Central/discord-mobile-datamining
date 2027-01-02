// === Module 21600: ToggleSelfMute ===

// Module 21600 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 14069 */;
import useMuteStates from "useMuteStates" /* 14070 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21596 */;
import ChannelStore from "ChannelStore" /* 5250 */;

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