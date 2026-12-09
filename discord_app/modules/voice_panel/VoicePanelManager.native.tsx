// === Module 20872: VoicePanelManager ===

// Module 20872 (VoicePanelManager)
import StageChannelUnifiedCallExperiment from "StageChannelUnifiedCallExperiment" /* 11579 */;
import MobileRTCV2Experiment from "MobileRTCV2Experiment" /* 11648 */;
import CallStore from "CallStore" /* 7988 */;
import ChannelStore from "ChannelStore" /* 5053 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5413 */;
import VoicePanelStore from "VoicePanelStore" /* 7959 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7580 */;

require = fn;
const queueSelfJoinMoment = fn(18706).queueSelfJoinMoment;
const prototype = function VoicePanelManager() {
  const applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
  applyArgumentsResult.actions = {
    VOICE_CHANNEL_SELECT(channelId) {
      channelId = channelId.channelId;
      if (channelId === undefined) {
        channelId = null;
      }
      if (obj.isMobileRTCV2Enabled("VoicePanelManager")) {
        let channel = null;
        if (null != channelId) {
          channel = ChannelStore.getChannel(channelId);
        }
        let isCallActiveResult = null != channelId;
        if (isCallActiveResult) {
          isCallActiveResult = callActive.isCallActive(channelId);
        }
        let tmp11 = null;
        if (RTCConnectionStore.getChannelId() !== channelId) {
          let guildId;
          if (channel != null) {
            guildId = channel.getGuildId();
          }
          if (null != guildId) {
            tmp11 = channelId;
          } else {
            tmp11 = null;
          }
        }
        queueSelfJoinMoment(tmp11);
      }
      const channelId1 = RTCConnectionStore.getChannelId();
      if (null != channelId1) {
        state = VoicePanelStore.getState();
        const channel1 = ChannelStore.getChannel(channelId1);
        let isGuildStageVoiceResult;
        if (channel1 != null) {
          isGuildStageVoiceResult = channel1.isGuildStageVoice();
        }
        if (isGuildStageVoiceResult) {
          if (!tmp2Result.isStageUnifiedCall(channel1, "VoicePanelManager")) {
            state.closeChannel(channelId1);
          }
          tmp2Result = StageChannelUnifiedCallExperiment;
        }
        const channels = state.channels;
        if (!channels.has(channelId1)) {
          state.openChannel(channelId1);
        }
      }
      obj = MobileRTCV2Experiment;
    },
    RTC_CONNECTION_STATE() {
      const channelId = RTCConnectionStore.getChannelId();
      if (null != channelId) {
        state = VoicePanelStore.getState();
        const channel = ChannelStore.getChannel(channelId);
        let isGuildStageVoiceResult;
        if (channel != null) {
          isGuildStageVoiceResult = channel.isGuildStageVoice();
        }
        if (isGuildStageVoiceResult) {
          if (!obj.isStageUnifiedCall(channel, "VoicePanelManager")) {
            state.closeChannel(channelId);
          }
          obj = StageChannelUnifiedCallExperiment;
        }
        const channels = state.channels;
        if (!channels.has(channelId)) {
          state.openChannel(channelId);
        }
      }
    }
  };
  return applyArgumentsResult;
}.prototype;
class prototype extends tmp2 {
}
const prototype1 = new prototype();
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/VoicePanelManager.native.tsx");

export default prototype1;