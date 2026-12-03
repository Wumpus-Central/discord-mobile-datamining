// === Module 21043: ToggleDeafen ===

// Module 21043 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 13169 */;
import useDeafStates from "useDeafStates" /* 14247 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21040 */;
import ChannelStore from "ChannelStore" /* 5003 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/headless_tasks/android/ToggleDeafen.tsx");

export default (channelId) => {
  channelId = channelId.channelId;
  return new Promise((arg0) => {
    closure_0 = arg0;
    HeadlessTaskUtilsDefault.awaitStorage(() => {
      const channel = ChannelStore.getChannel(channelId);
      const deafStates = useDeafStates.getDeafStates(channel);
      VoiceActionUtils.createDeafHandler(deafStates).onPress();
      closure_0(true);
    });
  });
};