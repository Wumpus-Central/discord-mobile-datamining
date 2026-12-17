// === Module 21363: ToggleDeafen ===

// Module 21363 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 13605 */;
import useDeafStates from "useDeafStates" /* 14659 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21360 */;
import ChannelStore from "ChannelStore" /* 5167 */;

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