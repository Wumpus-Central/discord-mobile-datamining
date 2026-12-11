// === Module 21091: ToggleSelfMute ===

// Module 21091 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 13434 */;
import useMuteStates from "useMuteStates" /* 13435 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21087 */;
import ChannelStore from "ChannelStore" /* 5091 */;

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