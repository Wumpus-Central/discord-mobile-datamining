// === Module 21010: ToggleDeafen ===

// Module 21010 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 13374 */;
import useDeafStates from "useDeafStates" /* 14453 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21007 */;
import ChannelStore from "ChannelStore" /* 5053 */;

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