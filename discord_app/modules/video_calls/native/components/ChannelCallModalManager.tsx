// === Module 14064: ChannelCallModalManager ===

// Module 14064 (ChannelCallModalManager)
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9013 */;
import UserStore from "UserStore" /* 1388 */;
import VoiceStateStore from "VoiceStateStore" /* 5357 */;
import LifecycleManager from "LifecycleManager" /* 2124 */;

require = fn;
class ChannelCallModalManager extends tmp2 {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    applyArgumentsResult.inVoiceChannel = false;
    applyArgumentsResult.handleCloseModal = function handleCloseModal() {
      const channel = applyArgumentsResult.channel;
      const currentUser = UserStore.getCurrentUser();
      let isInChannelResult = null != channel && null != currentUser;
      if (isInChannelResult) {
        isInChannelResult = VoiceStateStore.isInChannel(channel.id, currentUser.id);
      }
      if (tmp4) {
        const result = PrivateChannelCallUtils.dismissVoiceChannelScreens(channel);
        applyArgumentsResult.terminate();
      }
      applyArgumentsResult.inVoiceChannel = isInChannelResult;
      tmp4 = null != channel && applyArgumentsResult.inVoiceChannel && applyArgumentsResult.inVoiceChannel !== isInChannelResult;
    };
    return applyArgumentsResult;
  }
}
const prototype = ChannelCallModalManager.prototype;
prototype["_initialize"] = function _initialize(channel) {
  const self = this;
  this.channel = channel;
  const currentUser = UserStore.getCurrentUser();
  let isInChannelResult = null != channel && null != currentUser;
  if (isInChannelResult) {
    isInChannelResult = VoiceStateStore.isInChannel(channel.id, currentUser.id);
  }
  self.inVoiceChannel = isInChannelResult;
  VoiceStateStore.addChangeListener(self.handleCloseModal);
};
prototype["_terminate"] = function _terminate() {
  VoiceStateStore.removeChangeListener(this.handleCloseModal);
};
const channelCallModalManager = new ChannelCallModalManager();
const size = fn(2);
let result = size.fileFinishedImporting("modules/video_calls/native/components/ChannelCallModalManager.tsx");

export default channelCallModalManager;