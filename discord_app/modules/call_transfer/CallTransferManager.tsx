// discord_app/modules/call_transfer/CallTransferManager.tsx
import LoggerDefault from "../debug/Logger.tsx";
import StreamKeyUtils from "../go_live/utils/StreamKeyUtils.tsx";
import CallTransferExperiment2 from "CallTransferExperiment.tsx";
import CallTransferSession from "CallTransferSession.tsx";
import StreamActionCreators from "../../actions/StreamActionCreators.tsx";
import CallTransferActionCreators from "CallTransferActionCreators.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import ChannelRTCStore from "../calls/ChannelRTCStore.tsx";
import SoundboardStore from "../soundboard/SoundboardStore.tsx";
import ApplicationStreamingStore from "../../stores/ApplicationStreamingStore.tsx";
import AuthenticationStore from "../../stores/AuthenticationStore.tsx";
import ChannelStore from "../../stores/ChannelStore.tsx";
import MediaEngineStore from "../../stores/MediaEngineStore.tsx";
import RTCConnectionStore from "../../stores/RTCConnectionStore.tsx";
import UserStore from "../../stores/UserStore.tsx";
import AutomaticLifecycleManager from "../../lib/AutomaticLifecycleManager.tsx";

require = fn;
function isRemoteControlsEnabled() {
  const CallTransferExperiment = CallTransferExperiment2.CallTransferExperiment;
  return CallTransferExperiment.getConfig({ location: CallTransferManager }, CallTransferExperiment2.NO_EXPOSURE)
    .remoteControls;
}
function canObeyRemoteCommands() {
  const CallTransferExperiment = CallTransferExperiment2.CallTransferExperiment;
  let remoteControls = CallTransferExperiment.getConfig(
    { location: CallTransferManager },
    CallTransferExperiment2.NO_EXPOSURE,
  ).remoteControls;
  if (remoteControls) {
    remoteControls = null != RTCConnectionStore.getChannelId();
  }
  return remoteControls;
}
let closure_20 = async function _playRemoteSound(arg0) {
  if (c5 === 2) {
    c5 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj5 = { value, done: true };
      return obj5;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c5 = 2;
      if (0 === c4) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          closure_3 = tmp5;
          closure_2 = tmp2;
          closure_130_0 = closure_0;
          closure_130_1 = closure_1;
          let sound;
          let channel;
          c4 = 1;
          c5 = 1;
          const obj8 = {
            value: require("SoundboardActionCreators").maybeFetchSoundboardSounds({ disableAnalytics: true }),
            done: false,
          };
          return obj8;
        }
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 3;
        const obj9 = { value, done: true };
        return obj9;
      } else {
        sound = closure_131_5.getSound(closure_130_0, closure_130_1);
        channel = closure_131_8.getChannel(closure_131_10.getChannelId());
        let canMakeSoundResult = null != sound;
        if (canMakeSoundResult) {
          canMakeSoundResult = null != channel;
        }
        if (canMakeSoundResult) {
          canMakeSoundResult = closure_131_1(closure_131_2[18])(channel);
        }
        if (canMakeSoundResult) {
          canMakeSoundResult = closure_131_0(closure_131_2[19]).canMakeSound(channel);
          const obj = closure_131_0(closure_131_2[19]);
        }
        if (canMakeSoundResult) {
          canMakeSoundResult = closure_131_0(closure_131_2[19]).canUseSoundboardSound(
            closure_131_11.getCurrentUser(),
            sound,
            channel,
          );
          const obj2 = closure_131_0(closure_131_2[19]);
        }
        if (canMakeSoundResult) {
          if (!obj3.isDeafenedInChannel(channel)) {
            closure_131_0(closure_131_2[19]).playSound(sound, channel.id);
            const obj4 = closure_131_0(closure_131_2[19]);
          }
          obj3 = closure_131_0(closure_131_2[19]);
        }
        c5 = 3;
        return { value: "JSON", done: null };
      }
    } catch (tmp42) {
      c5 = tmp;
      throw tmp42;
    }
  }
};
const Constants = fn(1071);
({ ApplicationStreamStates: closure_12, RTCConnectionStates: map1 } = Constants);
const NativePermissionTypes = fn(6747).NativePermissionTypes;
const MediaEngineContextTypes = fn(5602).MediaEngineContextTypes;
const CallTransferManager = "CallTransferManager";
let closure_17 = new LoggerDefault("CallTransferManager");
class CallTransferManager extends tmp4 {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    applyArgumentsResult.watchedStreamCarry = null;
    timeout = new closure_0(closure_2[22]).Timeout();
    applyArgumentsResult.watchedStreamCarryTimeout = timeout;
    set = new Set();
    applyArgumentsResult.askedDeviceInfoSessionIds = set;
    obj = {
      POST_CONNECTION_OPEN: null,
      VOICE_STATE_UPDATES: null,
      PASSIVE_UPDATE_V2: null,
      REMOTE_COMMAND_RECEIVED: null,
      CALL_TRANSFER_WATCHED_STREAM_REQUESTED: null,
      RTC_CONNECTION_STATE: null,
    };
    closure_129_0 = () => {
      const askedDeviceInfoSessionIds = closure_0.askedDeviceInfoSessionIds;
      askedDeviceInfoSessionIds.clear();
      closure_0.queryOtherDeviceInfo();
    };
    closure_0 = undefined;
    closure_0 = closure_3(async (arg0) => {
      closure_2 = tmp3;
      await closure_0(closure_0);
      if (1 === tmp7) {
        c4 = 0;
        closure_129_0 = closure_3;
        logger.error("Failed to handle remote voice command", closure_129_0);
        c6 = 3;
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 !== 2) {
        c4 = 0;
      }
      return value;
    });
    obj.POST_CONNECTION_OPEN = function () {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    closure_130_0 = (arg0) => closure_0.handleVoiceStateUpdates(arg0);
    closure_0 = closure_3(async (arg0) => {
      closure_2 = tmp3;
      await closure_0(closure_0);
      if (1 === tmp7) {
        c4 = 0;
        closure_129_0 = closure_3;
        logger.error("Failed to handle remote voice command", closure_129_0);
        c6 = 3;
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 !== 2) {
        c4 = 0;
      }
      return value;
    });
    obj.VOICE_STATE_UPDATES = function () {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    closure_131_0 = (arg0) => closure_0.handleVoiceStateUpdates(arg0);
    closure_0 = closure_3(async (arg0) => {
      closure_2 = tmp3;
      await closure_0(closure_0);
      if (1 === tmp7) {
        c4 = 0;
        closure_129_0 = closure_3;
        logger.error("Failed to handle remote voice command", closure_129_0);
        c6 = 3;
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 !== 2) {
        c4 = 0;
      }
      return value;
    });
    obj.PASSIVE_UPDATE_V2 = function () {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    closure_132_0 = (payload) => closure_0.handleRemoteCommandReceived(payload);
    closure_0 = closure_3(async (arg0) => {
      closure_2 = tmp3;
      await closure_0(closure_0);
      if (1 === tmp7) {
        c4 = 0;
        closure_129_0 = closure_3;
        logger.error("Failed to handle remote voice command", closure_129_0);
        c6 = 3;
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 !== 2) {
        c4 = 0;
      }
      return value;
    });
    obj.REMOTE_COMMAND_RECEIVED = function () {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    closure_133_0 = (sessionId) => closure_0.handleWatchedStreamRequested(sessionId);
    closure_0 = closure_3(async (arg0) => {
      closure_2 = tmp3;
      await closure_0(closure_0);
      if (1 === tmp7) {
        c4 = 0;
        closure_129_0 = closure_3;
        logger.error("Failed to handle remote voice command", closure_129_0);
        c6 = 3;
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 !== 2) {
        c4 = 0;
      }
      return value;
    });
    obj.CALL_TRANSFER_WATCHED_STREAM_REQUESTED = function () {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    closure_134_0 = (arg0) => closure_0.handleRTCConnectionState(arg0);
    closure_0 = closure_3(async (arg0) => {
      closure_2 = tmp3;
      await closure_0(closure_0);
      if (1 === tmp7) {
        c4 = 0;
        closure_129_0 = closure_3;
        logger.error("Failed to handle remote voice command", closure_129_0);
        c6 = 3;
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 !== 2) {
        c4 = 0;
      }
      return value;
    });
    obj.RTC_CONNECTION_STATE = function () {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    applyArgumentsResult.actions = obj;
    closure_135_0 = undefined;
    closure_135_1 = applyArgumentsResult;
    closure_135_0 = closure_3(async (arg0) => {
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              let obj4 = { value, done: true };
              return obj4;
            } else {
              closure_3 = tmp5;
              const selectedParticipantId = tmp2;
              let payload;
              payload = closure_0.payload;
              let from_session_id;
              let self_mute;
              let self_deaf;
              let guild_id;
              let sound_id;
              let watchedStreamCarry;
              let stream_key;
              c6 = 1;
              c7 = 1;
              return { value: "formatToPlainString", done: true };
            }
          } else if (1 === tmp5) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              from_session_id = payload.from_session_id;
              const type = payload.type;
              if (closure_0(sendRemoteDeviceInfo[23]).CallTransferCommandTypes.WATCHED_STREAM_QUERY === type) {
                const result = closure_0(sendRemoteDeviceInfo[24]).sendRemoteWatchedStream(
                  from_session_id,
                  (function findWatchedStreamKey() {
                    const id2 = id.getId();
                    allActiveStreams = allActiveStreams.getAllActiveStreams();
                    const found = allActiveStreams.filter((ownerId) => {
                      let tmp = ownerId.ownerId !== closure_0;
                      if (tmp) {
                        tmp = ownerId.state !== constants.ENDED;
                      }
                      if (tmp) {
                        tmp = ownerId.state !== constants.FAILED;
                      }
                      return tmp;
                    });
                    if (0 === found.length) {
                      return null;
                    } else {
                      const selectedParticipantId2 = selectedParticipantId.getSelectedParticipantId(found[0].channelId);
                      let found1 = found.find((item) => closure_2_0(5987).encodeStreamKey(item) === closure_1);
                      if (found1 == null) {
                        found1 = found[0];
                      }
                      return id2(5987).encodeStreamKey(found1);
                    }
                  })(),
                );
                c7 = 3;
                const obj6 = { value: undefined, done: true };
                return obj6;
              } else if (closure_0(sendRemoteDeviceInfo[23]).CallTransferCommandTypes.DEVICE_INFO_QUERY === type) {
                const tmp51 = closure_0(sendRemoteDeviceInfo[24]);
                closure_5 = tmp51;
                sendRemoteDeviceInfo = tmp51.sendRemoteDeviceInfo;
                closure_1 = from_session_id;
                c6 = 2;
                c7 = 1;
                const obj7 = { value: closure_0(sendRemoteDeviceInfo[25]).getLocalTransferDeviceInfo(), done: false };
                return obj7;
              } else if (closure_0(sendRemoteDeviceInfo[23]).CallTransferCommandTypes.VOICE_STATE_UPDATE === type) {
                self_mute = payload.self_mute;
                self_deaf = payload.self_deaf;
                if (typeof self_mute === "boolean") {
                  if (typeof self_deaf === "boolean") {
                    if (canObeyRemoteCommands()) {
                      (function applyRemoteVoiceState(self_mute, self_deaf) {
                        closure_0 = self_mute;
                        closure_1 = self_deaf;
                        const Emitter = closure_1(504).Emitter;
                        Emitter.batched(() => {
                          let isSelfDeafResult = selfDeaf.isSelfDeaf();
                          let tmp2 = closure_1;
                          if (closure_1 !== isSelfDeafResult) {
                            const obj3 = { syncRemote: false, location: _location };
                            closure_2_1(5752).toggleSelfDeaf(obj3);
                            const obj2 = closure_2_1(5752);
                          }
                          if (!tmp2) {
                            if (isSelfDeafResult) {
                              isSelfDeafResult = closure_0;
                            }
                            tmp2 = isSelfDeafResult;
                          }
                          if (!tmp2) {
                            tmp2 = closure_0 === selfDeaf.getSettings().mute;
                          }
                          if (!tmp2) {
                            closure_2_1(5752).setSelfMute(constants2.DEFAULT, closure_0);
                            const obj4 = closure_2_1(5752);
                          }
                        });
                      })(self_mute, self_deaf);
                      c7 = 3;
                      return { value: "JSON", done: null };
                    } else {
                      c7 = 3;
                      return { value: "JSON", done: null };
                    }
                  }
                }
                c7 = 3;
                return { value: "JSON", done: null };
              } else if (closure_0(sendRemoteDeviceInfo[23]).CallTransferCommandTypes.DISCONNECT === type) {
                if (canObeyRemoteCommands()) {
                  closure_1(sendRemoteDeviceInfo[26]).disconnect();
                  c7 = 3;
                  const obj9 = { value: undefined, done: true };
                  return obj9;
                } else {
                  c7 = 3;
                  return { value: "JSON", done: null };
                }
              } else if (closure_0(sendRemoteDeviceInfo[23]).CallTransferCommandTypes.SOUNDBOARD_PLAY === type) {
                guild_id = payload.guild_id;
                sound_id = payload.sound_id;
                if (typeof guild_id === "string") {
                  if (typeof sound_id === "string") {
                    if (canObeyRemoteCommands()) {
                      c6 = 3;
                      c7 = 1;
                      const obj11 = {
                        value: (function playRemoteSound() {
                          const self = this;
                          const apply = closure_1_20.apply;
                          if (typeof apply === "unknown") {
                            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                          } else {
                            applyArgumentsResult = apply(self, arguments);
                          }
                          return applyArgumentsResult;
                        })(guild_id, sound_id),
                        done: false,
                      };
                      return obj11;
                    } else {
                      c7 = 3;
                      return { value: "JSON", done: null };
                    }
                  }
                }
                c7 = 3;
                return { value: "JSON", done: null };
              } else {
                if (closure_0(sendRemoteDeviceInfo[23]).CallTransferCommandTypes.WATCHED_STREAM_STATE === type) {
                  watchedStreamCarry = closure_131_1.watchedStreamCarry;
                  stream_key = payload.stream_key;
                  if (null != watchedStreamCarry) {
                    if (watchedStreamCarry.sessionId === from_session_id) {
                      if (typeof stream_key !== "string") {
                        const result1 = closure_131_1.clearWatchedStreamCarry();
                        c7 = 3;
                        const obj13 = { value: undefined, done: true };
                        return obj13;
                      } else {
                        watchedStreamCarry.streamKey = stream_key;
                        const result2 = closure_131_1.maybeWatchCarriedStream();
                      }
                    }
                  }
                  c7 = 3;
                  return { value: "JSON", done: null };
                }
                c7 = 3;
                return { value: "JSON", done: null };
              }
            }
          } else if (2 === tmp5) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              const obj14 = { value, done: true };
              return obj14;
            } else {
              const obj15 = { remoteControls: isRemoteControlsEnabled(), micUnavailable: null };
              const isEnabledResult = enabled.isEnabled();
              let tmp10 = !isEnabledResult;
              if (isEnabledResult) {
                tmp10 = !closure_1(sendRemoteDeviceInfo[14]).didHavePermission(constants.AUDIO);
                let obj3 = closure_1(sendRemoteDeviceInfo[14]);
              }
              obj15.micUnavailable = tmp10;
              sendRemoteDeviceInfo(closure_1, value, obj15);
              c7 = 3;
              const obj16 = { value: undefined, done: true };
              return obj16;
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj17 = { value, done: true };
            return obj17;
          } else {
            c7 = 3;
            const obj = { value: undefined, done: true };
            return obj;
          }
        } catch (tmp62) {
          c7 = tmp;
          throw tmp62;
        }
      }
    });
    applyArgumentsResult.handleRemoteCommandReceived = function () {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    applyArgumentsResult.handleVoiceStateUpdates = function handleVoiceStateUpdates(voiceStates) {
      voiceStates = voiceStates.voiceStates;
      if (voiceStates.some((userId) => userId.userId === id.getId())) {
        closure_0.queryOtherDeviceInfo();
      }
    };
    applyArgumentsResult.handleWatchedStreamRequested = function handleWatchedStreamRequested(sessionId) {
      closure_0.watchedStreamCarry = { sessionId: sessionId.sessionId, channelId: sessionId.channelId };
      const watchedStreamCarryTimeout = closure_0.watchedStreamCarryTimeout;
      watchedStreamCarryTimeout.start(15000, () => closure_1_0.clearWatchedStreamCarry());
    };
    applyArgumentsResult.handleRTCConnectionState = function handleRTCConnectionState(context) {
      if (context.context === MediaEngineContextTypes.DEFAULT) {
        const result = closure_0.maybeWatchCarriedStream();
        closure_0.queryOtherDeviceInfo();
      }
    };
    return applyArgumentsResult;
  }
}
const prototype = CallTransferManager.prototype;
prototype["_terminate"] = function _terminate() {
  const result = this.clearWatchedStreamCarry();
};
prototype["queryOtherDeviceInfo"] = function queryOtherDeviceInfo() {
  const otherDeviceCall = CallTransferSession.getOtherDeviceCall();
  let enabled = null != otherDeviceCall;
  if (enabled) {
    const CallTransferExperiment = CallTransferExperiment2.CallTransferExperiment;
    const obj2 = { location: CallTransferManager };
    enabled = CallTransferExperiment.getConfig(obj2, CallTransferExperiment2.NO_EXPOSURE).enabled;
  }
  if (enabled) {
    const askedDeviceInfoSessionIds = this.askedDeviceInfoSessionIds;
    const self = this;
    if (!askedDeviceInfoSessionIds.has(otherDeviceCall.sessionId)) {
      const askedDeviceInfoSessionIds2 = self.askedDeviceInfoSessionIds;
      askedDeviceInfoSessionIds2.add(otherDeviceCall.sessionId);
      const result = CallTransferActionCreators.queryRemoteDeviceInfo(otherDeviceCall.sessionId);
      const tmpResult = CallTransferActionCreators;
    }
  }
};
prototype["clearWatchedStreamCarry"] = function clearWatchedStreamCarry() {
  this.watchedStreamCarry = null;
  const watchedStreamCarryTimeout = this.watchedStreamCarryTimeout;
  watchedStreamCarryTimeout.stop();
};
prototype["maybeWatchCarriedStream"] = function maybeWatchCarriedStream() {
  const self = this;
  const watchedStreamCarry = this.watchedStreamCarry;
  let streamKey1;
  if (watchedStreamCarry != null) {
    streamKey1 = watchedStreamCarry.streamKey;
  }
  if (null != streamKey1) {
    if (RTCConnectionStore.getChannelId() === watchedStreamCarry.channelId) {
      if (RTCConnectionStore.getState() === constants.RTC_CONNECTED) {
        const streamKey = watchedStreamCarry.streamKey;
        const result = self.clearWatchedStreamCarry();
        const decodeStreamKeyResult = StreamKeyUtils.decodeStreamKey(streamKey);
        const streamForUser = ApplicationStreamingStore.getStreamForUser(
          decodeStreamKeyResult.ownerId,
          decodeStreamKeyResult.guildId,
        );
        let tmp2 = null != streamForUser;
        if (tmp2) {
          tmp2 = StreamKeyUtils.encodeStreamKey(streamForUser) === streamKey;
          const tmp6Result = StreamKeyUtils;
        }
        if (tmp2) {
          tmp2 = null == ApplicationStreamingStore.getActiveStreamForStreamKey(streamKey);
        }
        if (tmp2) {
          StreamActionCreators.watchStream(streamForUser);
          const tmp6Result2 = StreamActionCreators;
        }
      }
    }
  }
};
const callTransferManager = new CallTransferManager();
const size = fn(2);
let result = size.fileFinishedImporting("modules/call_transfer/CallTransferManager.tsx");

export default callTransferManager;
