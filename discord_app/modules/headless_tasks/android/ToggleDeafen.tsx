// === Module 20884: ToggleDeafen ===

// Module 20884 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 13296 */;
import useDeafStates from "useDeafStates" /* 14377 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 20881 */;
import ChannelStore from "ChannelStore" /* 5035 */;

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