// discord_common/js/packages/media-engine/native/Connection.tsx
import _modDef1413 from "../../../../../_runtime/metro/01413__.js";
import inject from "inject.tsx";
import RosterUpdate from "RosterUpdate.tsx";
import VideoQualityManager from "../VideoQualityManager.tsx";
import discord_common_BaseConnectionEvent from "../BaseConnectionEvent.tsx";
import _modDef5559 from "../../../../../_runtime/metro/05559__.js";
import VideoCodecUtils from "../utils/VideoCodecUtils.tsx";
import discord_common_VoiceEngine from "VoiceEngine.tsx";
import reduceDefault from "../../../../../_runtime/05607_reduce.js";
import _modDef5610 from "../../../../../_runtime/metro/05610__.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import BaseConnection from "../BaseConnection.tsx";

require = fn;
let Constants = fn(5520);
({
  StatsFilter: hasOwnProperty,
  ExperimentFlags: closure_6,
  DESKTOP_BITRATE_ENHANCED: metroImportDefault,
  DESKTOP_BITRATE: closure_8,
  MEDIA_SINK_WANTS_PROPERTIES: closure_9,
  MediaTypes: closure_10,
  SIMULCAST_HQ_QUALITY: closure_11,
} = Constants);
Constants = fn(5543);
({
  NATIVE_MODE_VALUES: closure_12,
  InputModes: map1,
  ConnectionStates: closure_14,
  Codecs: closure_15,
  MediaEngineContextTypes: closure_16,
  SpeakingFlags: closure_17,
  ResolutionTypes: closure_18,
  NativeFeatures: closure_19,
  NoiseCancellerError: closure_20,
  DEFAULT_VOLUME: closure_21,
  DEFAULT_STREAM_VOLUME: closure_22,
  DEFAULT_SOUNDSHARE_VOICE_BITRATE: closure_23,
  DEFAULT_CALL_BITRATE: closure_24,
  DEFAULT_CALL_MIN_BITRATE: closure_25,
  DEFAULT_CALL_MAX_BITRATE: closure_26,
  DEFAULT_PRIORITY_SPEAKER_DUCKING: closure_27,
  PING_INTERVAL: closure_28,
} = Constants);
let c29 = 0;
let Connection;
class Connection extends tmp4 {
  constructor(arg0, arg1, arg2) {
    tmp1 = new tmp(global, fn, tmp7, tmp6, tmp5, tmp4, tmp3, global, tmp2);
    closure_0 = tmp1;
    tmp9 = +closure_29;
    closure_29 = tmp9 + 1;
    tmp1.mediaEngineConnectionId = `Native-${tmp9}`;
    tmp1.selfVideo = false;
    tmp1.codecs = [];
    tmp1.initialCodecs = [];
    tmp1.videoEncoderFallbackPending = false;
    set = new Set();
    tmp1.videoDecoderFallbackSent = set;
    tmp1.lastOverrideCodecDenylist = "";
    tmp1.lastOverrideEncoderDenylist = "";
    tmp1.lastCaptureOverrides = "";
    tmp1.overrideCodecResetAt = 0;
    tmp11 = closure_0;
    tmp12 = closure_2;
    obj = closure_0(closure_2[5]);
    tmp1.desktopDegradationPreference = obj.getVoiceEngine().DegradationPreference.MAINTAIN_FRAMERATE;
    obj2 = closure_0(closure_2[5]);
    DISABLED = obj2.getVoiceEngine().DegradationPreference.MAINTAIN_FRAMERATE_AND_RESOLUTION;
    if (DISABLED == null) {
      tmp11Result = tmp11(tmp12[5]);
      DISABLED = tmp11Result.getVoiceEngine().DegradationPreference.DISABLED;
    }
    tmp1.sourceDesktopDegradationPreference = DISABLED;
    tmp11Result1 = tmp11(tmp12[5]);
    tmp1.videoDegradationPreference = tmp11Result1.getVoiceEngine().DegradationPreference.BALANCED;
    tmp1.localPans = {};
    tmp1.remoteAudioSSRCs = {};
    tmp1.remoteVideoSSRCs = {};
    tmp1.inputMode = InputModes.VOICE_ACTIVITY;
    tmp1.vadThreshold = -40;
    tmp1.vadAutoThreshold = true;
    tmp1.vadKrispActivationThreshold = 0.5;
    tmp1.vadUseKrisp = true;
    tmp1.vadLeading = 5;
    tmp1.vadTrailing = 25;
    tmp1.pttReleaseDelay = 20;
    tmp1.soundshareActive = false;
    tmp1.soundshareId = null;
    tmp1.soundshareSentSpeakingEvent = false;
    tmp1.echoCancellation = true;
    tmp1.noiseSuppression = true;
    tmp1.automaticGainControl = { enabled: true };
    tmp1.noiseCancellation = false;
    tmp1.noiseCancellationDuringProcessing = false;
    tmp1.echoReferenceMode = "mix";
    tmp1.attenuationFactor = 0.5;
    tmp1.attenuateWhileSpeakingSelf = false;
    tmp1.attenuateWhileSpeakingOthers = true;
    tmp1.qos = true;
    tmp1.minimumJitterBufferLevel = 0;
    tmp1.postponeDecodeLevel = 100;
    tmp1.reconnectInterval = 60000;
    tmp1.keyframeInterval = 0;
    tmp1.videoQualityMeasurement = "";
    tmp1.videoEncoderExperiments = "";
    tmp1.singleCpuCopy = false;
    tmp1.numFastUdpReconnects = 0;
    tmp1.lastPreparedTransitionId = -1;
    tmp1.lastExecutedTransitionId = -1;
    tmp1.passSecureFramesExecuteCallback = false;
    tmp1.currentVideoCodec = null;
    tmp1.lastDesktopEncodingOptions = null;
    tmp1.handleSpeakingNative = function handleSpeakingNative(id, flag, arg2) {
      if (typeof flag !== "boolean") {
        closure_0.handleSpeakingFlags(id, flag, arg2);
      }
    };
    tmp1.handleNativeMuteChanged = function handleNativeMuteChanged(arg0) {
      closure_0.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.NativeMuteChanged, arg0);
    };
    tmp1.handleSpeakingFlags = function handleSpeakingFlags(id, flag, arg2) {
      let NONE = closure_0.localSpeakingFlags[id];
      if (NONE == null) {
        NONE = constants6.NONE;
      }
      const experimentFlags = closure_0.experimentFlags;
      if (!experimentFlags.has(constants.SWALLOW_VOLUME_ONLY_SPEAKING_EVENTS)) {
        closure_0.localSpeakingFlags[id] = flag;
        if (id === closure_0.userId) {
          let audioSSRC = closure_0.audioSSRC;
        } else {
          audioSSRC = closure_0.remoteAudioSSRCs[id];
        }
        closure_0.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.Speaking, id, flag, audioSSRC, arg2);
        let tmp11 = flag & constants6.SOUNDSHARE;
        if (tmp11) {
          tmp11 = false === closure_0.soundshareSentSpeakingEvent;
        }
        if (tmp11) {
          closure_0.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.SoundshareSpeaking);
          closure_0.soundshareSentSpeakingEvent = true;
        }
      }
    };
    tmp1.handleSpeakingWhileMuted = function handleSpeakingWhileMuted() {
      closure_0.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.SpeakingWhileMuted);
    };
    tmp1.handlePing = function handlePing(arg0) {
      closure_0.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.Ping, arg0);
    };
    tmp1.handlePingTimeout = function handlePingTimeout(arg0, arg1, arg2, arg3) {
      let num = 4000;
      if (arg3 > 0) {
        num = arg3;
      }
      closure_0.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.PingTimeout, arg2, num);
    };
    tmp1.handleConnectionFailed = function handleConnectionFailed(arg0) {
      if (!closure_0.destroyed) {
        closure_0.setConnectionState(constants4.NO_ROUTE);
        const _HermesInternal = HermesInternal;
        closure_0.emit(
          discord_common_BaseConnectionEvent.BaseConnectionEvent.Error,
          "UDP endpoint retarget failed: " + arg0,
        );
      }
    };
    tmp1.handleVideoEncoderFallback = function handleVideoEncoderFallback(arg0) {
      closure_0 = arg0;
      if (!closure_0.videoEncoderFallbackPending) {
        if (obj.overrideCodecResetAt > 0) {
          const _performance = performance;
          if (performance.now() - obj.overrideCodecResetAt < 1000) {
            const logger2 = obj.logger;
            const _HermesInternal2 = HermesInternal;
            logger2.info("Suppressing encoder fallback for " + arg0 + " (override codec reset in progress)");
          }
        }
        const logger = obj.logger;
        const _HermesInternal = HermesInternal;
        logger.info("Falling back from current video encoder: " + arg0);
        const codecs = obj.codecs;
        const mapped = codecs.map((name) => {
          let tmp2 = closure_0 === name.name;
          if (!tmp2) {
            let tmp3 = "AV1" === name.name;
            if (tmp3) {
              tmp3 = "AV1X" === tmp;
            }
            tmp2 = tmp3;
          }
          if (tmp2) {
            name.encode = false;
          }
          return name;
        });
        obj.codecs = mapped.filter((type) => {
          let tmp = "video" === type.type;
          if (tmp) {
            tmp = false === type.encode;
          }
          if (tmp) {
            tmp = false === type.decode;
          }
          return !tmp;
        });
        obj.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.VideoEncoderFallback, obj.codecs);
        obj.videoEncoderFallbackPending = true;
      }
    };
    tmp1.handleVideoDecoderFallback = function handleVideoDecoderFallback(arg0) {
      closure_0 = arg0;
      const videoDecoderFallbackSent = closure_0.videoDecoderFallbackSent;
      if (!videoDecoderFallbackSent.has(arg0)) {
        const videoDecoderFallbackSent2 = obj.videoDecoderFallbackSent;
        videoDecoderFallbackSent2.add(arg0);
        const logger = obj.logger;
        const _HermesInternal = HermesInternal;
        logger.info("Falling back from current video decoder: " + arg0);
        const codecs = obj.codecs;
        const mapped = codecs.map((name) => {
          let tmp2 = closure_0 === name.name;
          if (!tmp2) {
            let tmp3 = "AV1" === name.name;
            if (tmp3) {
              tmp3 = "AV1X" === tmp;
            }
            tmp2 = tmp3;
          }
          if (tmp2) {
            name.decode = false;
          }
          return name;
        });
        obj.codecs = mapped.filter((type) => {
          let tmp = "video" === type.type;
          if (tmp) {
            tmp = false === type.encode;
          }
          if (tmp) {
            tmp = false === type.decode;
          }
          return !tmp;
        });
        obj.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.VideoDecoderFallback, obj.codecs);
      }
    };
    tmp1.handleVideoCodecError = function handleVideoCodecError(arg0) {
      closure_0.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.VideoCodecError, arg0);
    };
    tmp1.handleVideo = function handleVideo(arg0, ssrc, arg2, arr) {
      const tmp2 = _modDef5559(closure_0.videoStreamParameters);
      closure_0 = tmp2;
      if (arg0 === closure_0.userId) {
        if (null != arr) {
          const _Array = Array;
          if (Array.isArray(arr)) {
            if (arr.length > 0) {
              let item = arr.forEach((item) => {
                item = item.forEach((rid, index) => {
                  if (rid.rid === item.rid) {
                    const obj = {};
                    const merged = Object.assign(rid);
                    ({ ssrc: obj.ssrc, rtxSsrc: obj.rtxSsrc } = item);
                    obj.active = item.active;
                    item[index] = obj;
                  }
                });
              });
            }
          }
        }
        if (ssrc > 0) {
          tmp2[0].active = true;
          tmp2[0].ssrc = ssrc;
          let num5 = 0;
          if (null != ssrc) {
            num5 = 0;
            if (0 !== ssrc) {
              num5 = ssrc + 1;
            }
          }
          tmp2[0].rtxSsrc = num5;
        } else {
          tmp2[0].active = false;
        }
      } else if (ssrc > 0) {
        if (undefined !== obj.remoteVideoSSRCs[arg0]) {
          if (!obj2.includes(ssrc)) {
            items = [];
            items[HermesBuiltin.arraySpread(obj.remoteVideoSSRCs[arg0], 0)] = ssrc;
            obj.remoteVideoSSRCs[arg0] = items;
          }
          obj2 = obj.remoteVideoSSRCs[arg0];
        } else {
          const items1 = [ssrc];
          obj.remoteVideoSSRCs[arg0] = items1;
        }
      }
      closure_0.videoStreamParameters = tmp2;
      let tmp8 = null;
      if (null != arg2) {
        tmp8 = null;
        if ("" !== arg2) {
          tmp8 = arg2;
        }
      }
      if (arg0 === closure_0.userId) {
        let audioSSRC = obj.audioSSRC;
      } else {
        audioSSRC = obj.remoteAudioSSRCs[arg0];
      }
      let num7 = 0;
      if (null != ssrc) {
        num7 = 0;
        if (0 !== ssrc) {
          num7 = ssrc + 1;
        }
      }
      closure_0.emit(
        discord_common_BaseConnectionEvent.BaseConnectionEvent.Video,
        arg0,
        tmp8,
        audioSSRC,
        ssrc,
        num7,
        closure_0.videoStreamParameters,
      );
    };
    tmp1.handleFirstFrame = function handleFirstFrame(arg0, arg1, arg2) {
      closure_0.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.FirstFrame, arg0, arg1, arg2);
    };
    tmp1.handleFirstFrameStats = function handleFirstFrameStats(arg0) {
      closure_0.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.FirstFrameStats, arg0);
    };
    tmp1.handleFirstFrameEncryptedStats = function handleFirstFrameEncryptedStats(arg0) {
      closure_0.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.FirstFrameEncryptedStats, arg0);
    };
    tmp1.handleNoInput = function handleNoInput(arg0) {
      closure_0.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.Silence, !arg0);
    };
    tmp1.handleDesktopSourceEnded = function handleDesktopSourceEnded(arg0, arg1) {
      closure_0.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.DesktopSourceEnd, arg0, arg1);
    };
    tmp1.handleSoundshare = function handleSoundshare(arg0) {
      if (arg0) {
        closure_0.soundshareActive = true;
        const conn = closure_0.conn;
        const obj = { encodingVoiceBitRate: null };
        const _Math = Math;
        obj.encodingVoiceBitRate = Math.max(dependencyMap, closure_0.voiceBitrate);
        conn.setTransportOptions(obj);
        closure_0.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.SoundshareAttached);
      }
    };
    tmp1.handleSoundshareFailed = function handleSoundshareFailed(failureCode, failureReason, willRetry) {
      closure_0.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.SoundshareFailed, {
        failureCode,
        failureReason,
        willRetry,
      });
    };
    tmp1.handleSoundshareEnded = function handleSoundshareEnded() {
      closure_0.soundshareActive = false;
      if (!closure_0.destroyed) {
        const conn = closure_0.conn;
        const obj = { encodingVoiceBitRate: closure_0.voiceBitrate };
        conn.setTransportOptions(obj);
      }
    };
    tmp1.handleNewListenerNative = function handleNewListenerNative(arg0) {
      if (arg0 === discord_common_BaseConnectionEvent.BaseConnectionEvent.ConnectionStateChange) {
        closure_0.emit(arg0, closure_0.connectionState);
      }
    };
    tmp1.handleStats = function handleStats(rtp) {
      if (closure_0.connectionState !== constants4.DISCONNECTED) {
        if (null != rtp) {
          if (null != closure_0.stats) {
            const tmp26 = reduceDefault(
              rtp.rtp.outbound,
              (lost, packetsLost) => {
                let num = packetsLost.packetsLost;
                if (num == null) {
                  num = 0;
                }
                lost.lost = lost.lost + num;
                let num2 = packetsLost.packetsSent;
                if (num2 == null) {
                  num2 = 0;
                }
                lost.sent = lost.sent + num2;
                return lost;
              },
              { lost: 0, sent: 0 },
            );
            const tmp27 = reduceDefault(
              closure_0.stats.rtp.outbound,
              (lost, packetsLost) => {
                let num = packetsLost.packetsLost;
                if (num == null) {
                  num = 0;
                }
                lost.lost = lost.lost + num;
                let num2 = packetsLost.packetsSent;
                if (num2 == null) {
                  num2 = 0;
                }
                lost.sent = lost.sent + num2;
                return lost;
              },
              { lost: 0, sent: 0 },
            );
            const diff = tmp26.sent - tmp27.sent;
            const diff1 = tmp26.lost - tmp27.lost;
            if (0 === diff) {
              closure_0.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.OutboundLossRate, 0);
            } else if (diff > 0) {
              if (diff1 >= 0) {
                closure_0.emit(
                  discord_common_BaseConnectionEvent.BaseConnectionEvent.OutboundLossRate,
                  100 * _modDef5610(diff1 / (diff + diff1), 0, 1),
                );
                const tmp6 = _modDef5610(diff1 / (diff + diff1), 0, 1);
              }
            }
            const outbound = rtp.rtp.outbound;
            const first = outbound.filter((type) => "audio" === type.type)[0];
            const outbound1 = closure_0.stats.rtp.outbound;
            const first1 = outbound1.filter((type) => "audio" === type.type)[0];
            if (null != first) {
              if (null != first1) {
                if (null != first.framesCaptured) {
                  if (null != first1.framesCaptured) {
                    const diff2 = first.framesCaptured - first1.framesCaptured;
                    let tmp13 = diff2;
                    if (null != first.noiseCancellerFrames) {
                      let num3 = 0;
                      if (null != first1.noiseCancellerFrames) {
                        num3 = first.noiseCancellerFrames - first1.noiseCancellerFrames;
                      }
                      tmp13 = num3;
                    }
                    if (!obj2.supportsFeature(constants8.KRISP_NATIVE_ERROR)) {
                      if (closure_0.noiseCancellation) {
                        if (tmp13 > 50) {
                          if (null != first.noiseCancellerProcessTime) {
                            if (null != first1.noiseCancellerProcessTime) {
                              const diff3 = first.noiseCancellerProcessTime - first1.noiseCancellerProcessTime;
                              if (diff3 / tmp13 > 8) {
                                closure_0.emit(
                                  discord_common_BaseConnectionEvent.BaseConnectionEvent.NoiseCancellationError,
                                  constants9.KRISP_CPU_OVERUSE,
                                );
                              } else if (0 === diff3) {
                                closure_0.emit(
                                  discord_common_BaseConnectionEvent.BaseConnectionEvent.NoiseCancellationError,
                                  constants9.KRISP_FAILED,
                                );
                              }
                            }
                          }
                        }
                      }
                      if (closure_0.inputMode === constants3.VOICE_ACTIVITY) {
                        if (closure_0.vadAutoThreshold) {
                          if (closure_0.vadUseKrisp) {
                            if (diff2 > 50) {
                              if (null != first.voiceActivityDetectorProcessTime) {
                                if (null != first1.voiceActivityDetectorProcessTime) {
                                  if (
                                    (first.voiceActivityDetectorProcessTime - first1.voiceActivityDetectorProcessTime) /
                                      diff2 >
                                    4
                                  ) {
                                    closure_0.emit(
                                      discord_common_BaseConnectionEvent.BaseConnectionEvent.VoiceActivityDetectorError,
                                      constants9.KRISP_VAD_CPU_OVERUSE,
                                    );
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                    obj2 = inject;
                  }
                }
              }
            }
          }
          closure_0.stats = rtp;
        }
      } else {
        closure_0.off(discord_common_BaseConnectionEvent.BaseConnectionEvent.Stats, closure_0.handleStats);
      }
    };
    tmp1.handleMLSFailure = function handleMLSFailure(arg0, arg1) {
      closure_0.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.MLSFailure, arg0, arg1);
    };
    tmp1.videoSupported = importDefault;
    logger1 = new tmp11(tmp12[6]).Logger("Connection(" + global + ")");
    tmp1.logger = logger1;
    logger = tmp1.logger;
    enableNativeLoggerResult = logger.enableNativeLogger(true);
    return tmp1;
  }
  destroy() {
    self = this;
    self = this;
    flag = global;
    if (global === undefined) {
      flag = false;
    }
    conn = self.conn;
    destroyResult = conn.destroy(flag);
    keys = Object.keys(self.localSpeakingFlags);
    found = keys.filter((item) => item !== self.userId);
    item = found.forEach((item) =>
      self.emit(
        discord_common_BaseConnectionEvent.BaseConnectionEvent.Speaking,
        item,
        constants6.NONE,
        self.remoteAudioSSRCs[item],
      ),
    );
    setConnectionStateResult = self.setConnectionState(ConnectionStates.DISCONNECTED);
    destroyResult1 = super.destroy();
    return;
  }
}
const prototype = Connection.prototype;
Connection["create"] = function create(arg0, _0, arg2, videoSupported) {
  const obj = new Connection(arg0, _0, videoSupported);
  obj.initialize(arg2);
  return obj;
};
Connection["createReplay"] = function createReplay(arg0, arg1) {
  _require = arg0;
  const obj = new Connection(arg0, "0", true);
  voiceEngine = require("inject").getVoiceEngine();
  items = [{ type: constants2.VIDEO, rid: "100", ssrc: 0, rtxSsrc: 0, quality: 100, active: false }];
  const result = obj.initializeStreamParameters(items);
  const replayConnection = voiceEngine.createReplayConnection(
    "default",
    () => {
      obj.on(discord_common_BaseConnectionEvent.BaseConnectionEvent.Stats, obj.handleStats);
      let conn = obj.conn;
      conn.setOnVideoCallback(obj.handleVideo);
      const codecCapabilities = voiceEngine.getCodecCapabilities((arg0) => {
        closure_0(voiceEngine[8]);
        items = [{ type: "audio", name: constants.OPUS, priority: 1, payloadType: 120 }];
        if (videoSupported.videoSupported) {
          const tmpResult = closure_0(voiceEngine[8]);
          let mapped = closure_0(voiceEngine[8])
            .filterVideoCodecs(arg0, tmp4)
            .map((name, index) => {
              const sum = 101 + 2 * index;
              return {
                type: "video",
                name: name.name,
                priority: index + 1,
                payloadType: sum,
                rtxPayloadType: sum + 1,
                encode: name.encode,
                decode: name.decode,
              };
            });
          const filterVideoCodecsResult = closure_0(voiceEngine[8]).filterVideoCodecs(arg0, tmp4);
        } else {
          mapped = [];
        }
        HermesBuiltin.arraySpread(mapped, 1);
        videoSupported.codecs = items;
        videoSupported.setCodecs(constants.OPUS, constants.H264, closure_1_0);
        const conn = videoSupported.conn;
        conn.startReplay();
        const obj2 = { type: "audio", name: constants.OPUS, priority: 1, payloadType: 120 };
      });
    },
    arg1,
  );
  let tmp3 = null;
  if (null != replayConnection) {
    obj.conn = replayConnection;
    tmp3 = obj;
  }
  return tmp3;
};
prototype["initialize"] = function initialize(address) {
  const self = this;
  closure_1 = address;
  let logger = this.logger;
  logger.info("Creating connection to " + address.address + ":" + address.port + " with audio ssrc: " + address.ssrc);
  this.beginInitializeAt = performance.now();
  ({ ssrc: this.audioSSRC, streamUserId: this.streamUserId } = address);
  let result = this.initializeStreamParameters(address.streamParameters);
  items = [
    {
      type: constants2.AUDIO,
      ssrc: this.audioSSRC,
      rid: "",
      maxBitrate: 64000,
      soundshare: this.context === constants5.STREAM,
    },
    ...this.videoStreamParameters,
  ];
  address.streamParameters = items;
  address.context = this.context;
  const voiceEngine = createVoiceConnection(2140).getVoiceEngine();
  if (null != voiceEngine.createOwnStreamConnectionWithOptions) {
    if (self.context !== constants5.STREAM) {
      const createVoiceConnectionWithOptions = voiceEngine.createVoiceConnectionWithOptions;
    }
    const createOwnStreamConnectionWithOptions = voiceEngine.createOwnStreamConnectionWithOptions;
  } else {
    if (null != voiceEngine.createOwnStreamConnection) {
      if (self.context === constants5.STREAM) {
        if (self.streamUserId === self.userId) {
          createVoiceConnection = voiceEngine.createOwnStreamConnection;
        }
        let fn = function s(arg0, ssrc, arg2) {
          return createVoiceConnection(
            ssrc.ssrc,
            self.userId,
            ssrc.address,
            ssrc.port,
            arg2,
            ssrc.experiments,
            ssrc.streamParameters,
          );
        };
      }
      createVoiceConnection = voiceEngine.createVoiceConnection;
    } else {
      fn = function s(userId, ssrc, arg2) {
        const voiceConnection = new voiceEngine.VoiceConnection(
          ssrc.ssrc,
          userId,
          ssrc.address,
          ssrc.port,
          arg2,
          ssrc.experiments,
          ssrc.streamParameters,
        );
        return voiceConnection;
      };
    }
    const fnResult = fn(self.userId, address, (arg0, transportInfo) => {
      if (!self.destroyed) {
        if (null != arg0) {
          if ("" !== arg0) {
            self.setConnectionState(constants.NO_ROUTE);
            self.emit(createVoiceConnection(fnResult[7]).BaseConnectionEvent.Error, arg0);
          }
        }
        if (null == transportInfo) {
          const _Error = Error;
          const error = new Error("Invalid transport info");
          throw error;
        } else {
          self.transportInfo = transportInfo;
          const protocol = transportInfo.protocol;
          address = transportInfo.address;
          const port = transportInfo.port;
          let logger = self.logger;
          const _HermesInternal = HermesInternal;
          logger.info("Connected with local address " + address + ":" + port + " and protocol: " + protocol);
          const _performance = performance;
          self.onConnectCallbackAt = performance.now();
          const codecCapabilities = voiceEngine.getCodecCapabilities((arg0) => {
            connectionTransportOptions.onVideoCodecsCallbackAt = performance.now();
            let logger = connectionTransportOptions.logger;
            logger.info("Available engine codecs: " + JSON.stringify(arg0));
            const experimentCodecs = createVoiceConnection(fnResult[8]).getExperimentCodecs(
              connectionTransportOptions.experimentFlags,
            );
            const logger2 = connectionTransportOptions.logger;
            logger2.info("Experimental codecs: " + JSON.stringify(experimentCodecs));
            let obj = createVoiceConnection(fnResult[8]);
            const parseNativeCodecsResult = createVoiceConnection(fnResult[8]).parseNativeCodecs(arg0);
            items = [{ type: "audio", name: constants2.OPUS, priority: 1, payloadType: 120 }];
            if (connectionTransportOptions.videoSupported) {
              let result = createVoiceConnection(fnResult[8]).filterParsedVideoCodecs(
                parseNativeCodecsResult,
                experimentCodecs,
                tmp7,
              );
              let mapped = result.map((name, index) => {
                const sum = 101 + 2 * index;
                return {
                  type: "video",
                  name: name.name,
                  priority: index + 1,
                  payloadType: sum,
                  rtxPayloadType: sum + 1,
                  encode: name.encode,
                  decode: name.decode,
                };
              });
              const tmp3Result = createVoiceConnection(fnResult[8]);
            } else {
              mapped = [];
            }
            HermesBuiltin.arraySpread(mapped, 1);
            connectionTransportOptions.codecs = items;
            new Map(
              parseNativeCodecsResult.map((item) => {
                items = [,];
                ({ name: arr[0], encode: arr[1] } = item);
                return items;
              }),
            );
            const codecs1 = connectionTransportOptions.codecs;
            connectionTransportOptions.initialCodecs = codecs1.map((type) => {
              const obj = {};
              const merged = Object.assign(type);
              if ("video" === type.type) {
                let encode2 = map.get(type.name);
                if (encode2 == null) {
                  encode2 = type.encode;
                }
                let encode = encode2;
              } else {
                encode = type.encode;
              }
              obj.encode = encode;
              return obj;
            });
            ({ logger: logger3, codecs } = connectionTransportOptions);
            const found = codecs.filter((type) => "audio" === type.type);
            logger3.info("Audio codecs: " + found.map((name) => name.name));
            ({ logger: logger4, codecs: codecs2 } = connectionTransportOptions);
            const found1 = codecs2.filter((type) => "video" === type.type);
            logger4.info(
              "Video codecs: " +
                found1.map((name) => name.name + "[encode: " + name.encode + ", decode: " + name.decode + "]"),
            );
            const encryptionModes = port.getEncryptionModes((arg0) => {
              connectionTransportOptions.onEncryptionModesCallbackAt = performance.now();
              let logger = connectionTransportOptions.logger;
              logger.info("Encryption modes: " + arg0);
              port.setTransportOptions(connectionTransportOptions.getConnectionTransportOptions());
              let selfMute = connectionTransportOptions.selfMute;
              if (!selfMute) {
                selfMute = connectionTransportOptions.context === constants3.STREAM;
              }
              port.setSelfMute(selfMute);
              port.setSelfDeafen(connectionTransportOptions.selfDeaf);
              const result = port.setOnSpeakingCallback(connectionTransportOptions.handleSpeakingNative);
              if (port.setOnNativeMuteChangedCallback != null) {
                const result1 = setOnNativeMuteChangedCallback(connectionTransportOptions.handleNativeMuteChanged);
              }
              if (port.setOnSpeakingWhileMutedCallback != null) {
                const result2 = setOnSpeakingWhileMutedCallback(connectionTransportOptions.handleSpeakingWhileMuted);
              }
              const setPingInterval = port.setPingInterval;
              if (setPingInterval != null) {
                setPingInterval(closure_3_28);
              }
              port.setPingCallback(connectionTransportOptions.handlePing);
              if (port.setPingTimeoutCallback != null) {
                const result3 = setPingTimeoutCallback(connectionTransportOptions.handlePingTimeout);
              }
              if (port.setOnVideoEncoderFallbackCallback != null) {
                const result4 = setOnVideoEncoderFallbackCallback(
                  connectionTransportOptions.handleVideoEncoderFallback,
                );
              }
              if (port.setOnVideoDecoderFallbackCallback != null) {
                const result5 = setOnVideoDecoderFallbackCallback(
                  connectionTransportOptions.handleVideoDecoderFallback,
                );
              }
              if (port.setVideoCodecErrorCallback != null) {
                const result6 = setVideoCodecErrorCallback(connectionTransportOptions.handleVideoCodecError);
              }
              voiceEngine.setTransportOptions({
                builtInEchoCancellation: true,
                echoCancellation: connectionTransportOptions.echoCancellation,
                noiseSuppression: connectionTransportOptions.noiseSuppression,
                automaticGainControl: connectionTransportOptions.automaticGainControl.enabled,
                automaticGainControlConfig: connectionTransportOptions.automaticGainControl,
                noiseCancellation: connectionTransportOptions.noiseCancellation,
                noiseCancellationDuringProcessing: connectionTransportOptions.noiseCancellationDuringProcessing,
              });
              voiceEngine.setNoInputThreshold(-100);
              voiceEngine.setNoInputCallback(connectionTransportOptions.handleNoInput);
              if (connectionTransportOptions.videoSupported) {
                port.setOnVideoCallback(connectionTransportOptions.handleVideo);
                if (port.setOnFirstFrameCallback != null) {
                  const result7 = setOnFirstFrameCallback(connectionTransportOptions.handleFirstFrame);
                }
                if (port.setOnFirstFrameDeliveredStatsCallback != null) {
                  const result8 = setOnFirstFrameDeliveredStatsCallback(
                    connectionTransportOptions.handleFirstFrameStats,
                  );
                }
                if (port.setOnFirstFrameEncryptedStatsCallback != null) {
                  const result9 = setOnFirstFrameEncryptedStatsCallback(
                    connectionTransportOptions.handleFirstFrameEncryptedStats,
                  );
                }
                const setOnDesktopSourceEnded = port.setOnDesktopSourceEnded;
                if (setOnDesktopSourceEnded != null) {
                  const result10 = setOnDesktopSourceEnded(connectionTransportOptions.handleDesktopSourceEnded);
                }
                const setOnSoundshare = port.setOnSoundshare;
                if (setOnSoundshare != null) {
                  setOnSoundshare(connectionTransportOptions.handleSoundshare);
                }
                const setOnSoundshareEnded = port.setOnSoundshareEnded;
                if (setOnSoundshareEnded != null) {
                  setOnSoundshareEnded(connectionTransportOptions.handleSoundshareEnded);
                }
                const setOnSoundshareFailed = port.setOnSoundshareFailed;
                if (setOnSoundshareFailed != null) {
                  const result11 = setOnSoundshareFailed(connectionTransportOptions.handleSoundshareFailed);
                }
              }
              if (port.setOnMLSFailureCallback != null) {
                const result12 = setOnMLSFailureCallback(connectionTransportOptions.handleMLSFailure);
              }
              connectionTransportOptions.setConnectionState(constants.CONNECTED);
              connectionTransportOptions.emit(createVoiceConnection(fnResult[7]).BaseConnectionEvent.Connected, map, {
                address,
                port,
                mode: connectionTransportOptions.chooseEncryptionMode(address.modes, arg0),
                codecs: connectionTransportOptions.codecs,
              });
              connectionTransportOptions.on(
                createVoiceConnection(fnResult[7]).BaseConnectionEvent.Stats,
                connectionTransportOptions.handleStats,
              );
              const userOptions = connectionTransportOptions.getUserOptions();
              const item = userOptions.forEach((item) => {
                logger = logger.logger;
                ({ id, ssrc, videoSsrcs } = item);
                let num;
                if (videoSsrcs != null) {
                  num = videoSsrcs.join(",");
                }
                if (num == null) {
                  num = 0;
                }
                return logger.info("Creating user: " + id + " with audio SSRC: " + ssrc + " and video SSRCs: " + num);
              });
              connectionTransportOptions.mergeUsers(userOptions);
              connectionTransportOptions.emit(
                createVoiceConnection(fnResult[7]).BaseConnectionEvent.RemoteStreamsReady,
                userOptions.length,
              );
              const keys = Object.keys(connectionTransportOptions.localSpeakingFlags);
              for (const item10172 of keys) {
                if (item10172 !== connectionTransportOptions.userId) {
                  let setSpeakingFlagsResult = connectionTransportOptions.setSpeakingFlags(
                    item10172,
                    connectionTransportOptions.localSpeakingFlags[item10172],
                  );
                }
                continue;
              }
              const obj3 = {
                builtInEchoCancellation: true,
                echoCancellation: connectionTransportOptions.echoCancellation,
                noiseSuppression: connectionTransportOptions.noiseSuppression,
                automaticGainControl: connectionTransportOptions.automaticGainControl.enabled,
                automaticGainControlConfig: connectionTransportOptions.automaticGainControl,
                noiseCancellation: connectionTransportOptions.noiseCancellation,
                noiseCancellationDuringProcessing: connectionTransportOptions.noiseCancellationDuringProcessing,
              };
              const obj4 = {
                address,
                port,
                mode: connectionTransportOptions.chooseEncryptionMode(address.modes, arg0),
                codecs: connectionTransportOptions.codecs,
              };
            });
            const obj2 = createVoiceConnection(fnResult[8]);
            let obj3 = { type: "audio", name: constants2.OPUS, priority: 1, payloadType: 120 };
          });
        }
      }
    });
    self.conn = fnResult;
    dependencyMap = fnResult;
    self.passSecureFramesExecuteCallback = tmp4(2140).supportsFeature(constants8.SECURE_FRAMES_EXECUTE_CALLBACK);
    if (fnResult.setOnConnectionFailedCallback != null) {
      let result1 = setOnConnectionFailedCallback(self.handleConnectionFailed);
    }
    if (fnResult.setSecureFramesStateUpdateCallback != null) {
      let result2 = setSecureFramesStateUpdateCallback((arg0) => {
        const logger = self.logger;
        logger.info("DAVE protocol state update: " + JSON.stringify(arg0));
        self.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.SecureFramesUpdate, arg0);
      });
    }
    if (fnResult.setDesktopSourceStatusCallback != null) {
      let result3 = setDesktopSourceStatusCallback((type) => {
        if ("videohook_start" === type.type) {
          self.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.VideoHookStart);
        } else if ("videohook_stop" === type.type) {
          self.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.VideoHookStop);
        } else if ("videohook_initialize" === type.type) {
          self.emit(
            discord_common_BaseConnectionEvent.BaseConnectionEvent.VideoHookInitialize,
            type.backend,
            type.format,
            type.framebufferFormat,
            type.sampleCount,
            type.success,
            type.reinitialization,
          );
        } else if ("screenshare_finish" === type.type) {
          const ScreenshareFinish = discord_common_BaseConnectionEvent.BaseConnectionEvent.ScreenshareFinish;
          ({
            screenshareFrames,
            videohookFrames,
            hybridDxgiFrames,
            hybridGdiFrames,
            hybridVideohookFrames,
            hybridGraphicsCaptureFrames,
            hybridCaptureMethodSwitches,
            hybridGdiBitBltFrames,
            hybridGdiPrintWindowFrames,
            hybridGraphicsCaptureFramesUnique,
            hybridDxgiFramesUnique,
            hybridVideohookFramesUnique,
            hybridGdiBitBltFramesUnique,
            hybridGdiPrintWindowFramesUnique,
            skipHistoryJson,
            quartzFrames,
            desktopCapturerType,
          } = type);
          if (desktopCapturerType == null) {
            desktopCapturerType = type.desktop_capturer_type;
          }
          self.emit(
            ScreenshareFinish,
            screenshareFrames,
            videohookFrames,
            hybridDxgiFrames,
            hybridGdiFrames,
            hybridVideohookFrames,
            hybridGraphicsCaptureFrames,
            hybridCaptureMethodSwitches,
            hybridGdiBitBltFrames,
            hybridGdiPrintWindowFrames,
            hybridGraphicsCaptureFramesUnique,
            hybridDxgiFramesUnique,
            hybridVideohookFramesUnique,
            hybridGdiBitBltFramesUnique,
            hybridGdiPrintWindowFramesUnique,
            skipHistoryJson,
            quartzFrames,
            desktopCapturerType,
            type.activity,
            type.goLiveCameraFrames,
            type.screenCaptureKitFrames,
            type.hdrFramesCapable,
            type.hdrFrames,
            type.targetWindowElevated,
            type.pipewireFrames,
            type.x11Frames,
            type.videohookBackend,
          );
        } else if ("video_state" === type.type) {
          self.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.VideoState, type.state);
        } else {
          type = type.type;
          if (type.startsWith("soundshare_")) {
            self.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.SoundshareTrace, type);
          }
        }
      });
    }
    self.on("newListener", self.handleNewListenerNative);
    const tmp4Result = tmp4(2140);
  }
  let obj = {
    type: constants2.AUDIO,
    ssrc: this.audioSSRC,
    rid: "",
    maxBitrate: 64000,
    soundshare: this.context === constants5.STREAM,
  };
  let obj2 = createVoiceConnection(2140);
  tmp4 = createVoiceConnection;
};
prototype["setCodecs"] = function setCodecs(OPUS, H264, context) {
  const self = this;
  this.currentVideoCodec = H264;
  if (this.currentVideoCodec !== H264) {
    if (null != self.lastDesktopEncodingOptions) {
      const lastDesktopEncodingOptions = self.lastDesktopEncodingOptions;
      const result = self.setDesktopEncodingOptions(
        lastDesktopEncodingOptions.width,
        lastDesktopEncodingOptions.height,
        lastDesktopEncodingOptions.framerate,
      );
    }
  }
  const conn = self.conn;
  conn.setTransportOptions(self.getCodecOptions(OPUS, H264, context));
  if (self.videoEncoderFallbackPending) {
    self.videoEncoderFallbackPending = false;
  }
};
prototype["getStats"] = function getStats() {
  const self = this;
  return (async () => {
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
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
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_1 = tmp3;
            _self = tmp7;
            if (self.connectionState === constants.DISCONNECTED) {
              c5 = 3;
              return { value: null, done: true };
            } else {
              c3 = 1;
              const promise = new Promise((arg0) => {
                closure_0 = arg0;
                function resolveWithStats(arg0) {
                  closure_0(
                    closure_1(closure_2[10])(
                      closure_2_0.mediaEngineConnectionId,
                      arg0,
                      closure_2_0.remoteVideoSinkWants,
                      closure_2_0.localVideoSinkWants,
                    ),
                  );
                }
                if (null != closure_0.conn.getFilteredStats) {
                  const conn2 = tmp.conn;
                  const filteredStats = conn2.getFilteredStats(constants.ALL, resolveWithStats);
                } else if (null != tmp.conn.getStats) {
                  const conn = tmp.conn;
                  const stats = conn.getStats(resolveWithStats);
                } else {
                  const voiceEngine = closure_1_0(dependencyMap[5]).getVoiceEngine();
                  const stats1 = voiceEngine.getStats(resolveWithStats);
                  const obj = closure_1_0(dependencyMap[5]);
                }
              });
              c4 = 2;
              c5 = 1;
              const obj5 = { value: _self(tmp25[9]).timeout(promise, _self(tmp25[11]).STATS_INTERVAL), done: false };
              return obj5;
            }
          }
        } else if (1 === tmp7) {
          c3 = 0;
          closure_128_0 = tmp25;
          if (closure_128_0 instanceof _self(tmp25[9]).TimeoutError) {
            c5 = 3;
            return { value: null, done: true };
          } else {
            throw closure_128_0;
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          c5 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          c3 = 0;
          c5 = 3;
          let obj = { value, done: true };
          return obj;
        }
      } catch (tmp25) {
        if (tmp4 === c3) {
          c5 = tmp2;
          throw tmp25;
        } else {
          c4 = tmp;
        }
      }
    }
  })();
};
prototype["createUser"] = function createUser(id, ssrc, arg2) {
  const self = this;
  if (null != this.remoteAudioSSRCs[id]) {
    if (0 === ssrc) {
      const logger = self.logger;
      const _HermesInternal = HermesInternal;
      logger.info("Ignoring attempt to recreate user " + id + " with 0 audio SSRC");
    }
  }
  if (undefined !== this.remoteVideoSSRCs[id]) {
    items = [];
    HermesBuiltin.arraySpread(tmp2, 0);
    let sorted = items.sort();
  } else {
    sorted = [];
  }
  if (undefined === arg2) {
    let items1 = sorted;
    if (sorted == null) {
      items1 = [];
    }
    let sorted1 = items1;
  } else {
    const items2 = [];
    HermesBuiltin.arraySpread(arg2, 0);
    sorted1 = items2.sort();
  }
  _modDef1413(sorted, sorted1);
  self.remoteAudioSSRCs[id] = ssrc;
  let items3 = sorted1;
  if (sorted1 == null) {
    items3 = [];
  }
  self.remoteVideoSSRCs[id] = items3;
  if (self.userId !== id) {
    if (tmp !== ssrc) {
      let num5 = 0;
      if (undefined !== sorted1) {
        num5 = 0;
        if (sorted1.length > 0) {
          num5 = sorted1[0];
        }
      }
      const obj = { id, ssrc, videoSsrc: num5, videoSsrcs: sorted1, rtxSsrc: null, mute: null, volume: null };
      let num6 = 0;
      if (null != num5) {
        num6 = 0;
        if (0 !== num5) {
          num6 = num5 + 1;
        }
      }
      obj.rtxSsrc = num6;
      obj.mute = self.getLocalMute(id);
      obj.volume = self.getLocalVolume(id);
      if (self.connectionState === constants4.CONNECTED) {
        const logger2 = self.logger;
        let num8;
        if (sorted1 != null) {
          num8 = sorted1.join(",");
        }
        if (num8 == null) {
          num8 = 0;
        }
        const _HermesInternal2 = HermesInternal;
        logger2.info("Creating user: " + id + " with audio SSRC: " + ssrc + " and video SSRCs: " + num8);
        const items4 = [obj];
        self.mergeUsers(items4);
      }
      const rect = self.localPans[id];
      if (null != rect) {
        self.setLocalPan(id, rect.left, rect.right);
      }
      let tmp21 = null != tmp20;
      if (tmp21) {
        tmp21 = tmp20 !== constants6.NONE;
      }
      if (tmp21) {
        self.setSpeakingFlags(id, tmp20);
      }
    }
  }
};
prototype["destroyUser"] = function destroyUser(arg0) {
  const self = this;
  if (arg0 in this.remoteAudioSSRCs) {
    const conn = self.conn;
    conn.destroyUser(arg0);
    const remoteAudioSSRCs = self.remoteAudioSSRCs;
    delete tmp3[tmp2];
    const remoteVideoSSRCs = self.remoteVideoSSRCs;
    delete tmp[tmp2];
  }
};
prototype["setSelfMute"] = function setSelfMute(selfMute) {
  this.selfMute = selfMute;
  const conn = this.conn;
  conn.setSelfMute(selfMute);
  this.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.Mute, selfMute);
};
prototype["getSelfMute"] = function getSelfMute() {
  return this.selfMute;
};
prototype["getSelfDeaf"] = function getSelfDeaf() {
  return this.selfDeaf;
};
prototype["setSelfDeaf"] = function setSelfDeaf(deaf) {
  this.selfDeaf = deaf;
  const conn = this.conn;
  conn.setSelfDeafen(deaf);
  this.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.Deafen, deaf);
};
prototype["setSoundshareSource"] = function setSoundshareSource(arg0, soundshareLoopback) {
  const self = this;
  let num = arg0;
  if (this.soundshareId !== arg0) {
    if (self.context === constants5.STREAM) {
      self.soundshareId = num;
      self.soundshareSentSpeakingEvent = false;
      if (null === num) {
        num = 0;
      }
      const conn = self.conn;
      const obj = { soundsharePid: num, soundshareEventDriven: true, soundshareLoopback };
      conn.setTransportOptions(obj);
    }
  }
};
prototype["setLocalMute"] = function setLocalMute(userId, flag) {
  this.localMutes[userId] = flag;
  const conn = this.conn;
  conn.setLocalMute(userId, flag);
  this.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.LocalMute, userId, flag);
};
prototype["setUserPosition"] = function setUserPosition(item10006, position) {
  const conn = this.conn;
  const setUserPosition = conn.setUserPosition;
  if (setUserPosition != null) {
    setUserPosition(item10006, position);
  }
};
prototype["fastUdpReconnect"] = function fastUdpReconnect() {
  const self = this;
  if (null != this.conn.fastUdpReconnect) {
    self.numFastUdpReconnects = self.numFastUdpReconnects + 1;
    const conn = self.conn;
    conn.fastUdpReconnect();
  }
};
prototype["setUdpEndpoint"] = function setUdpEndpoint(address) {
  const conn = this.conn;
  const setUdpEndpoint = conn.setUdpEndpoint;
  if (setUdpEndpoint != null) {
    address = undefined;
    if (address != null) {
      address = address.address;
    }
    if (address == null) {
      address = null;
    }
    let num;
    if (address != null) {
      num = address.port;
    }
    if (num == null) {
      num = 0;
    }
    setUdpEndpoint(address, num);
  }
};
prototype["getNumFastUdpReconnects"] = function getNumFastUdpReconnects() {
  let numFastUdpReconnects = null;
  if (null != this.conn.fastUdpReconnect) {
    numFastUdpReconnects = this.numFastUdpReconnects;
  }
  return numFastUdpReconnects;
};
prototype["wasRemoteDisconnected"] = function wasRemoteDisconnected() {
  const conn = this.conn;
  const wasRemoteDisconnected = conn.wasRemoteDisconnected;
  if (wasRemoteDisconnected != null) {
    const result = wasRemoteDisconnected();
  }
};
prototype["setLocalVideoDisabled"] = function setLocalVideoDisabled(arg0, arg1) {
  this.disabledLocalVideos[arg0] = arg1;
  this.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.LocalVideoDisabled, arg0, arg1);
};
prototype["setMinimumJitterBufferLevel"] = function setMinimumJitterBufferLevel(minimumJitterBufferLevel) {
  this.minimumJitterBufferLevel = minimumJitterBufferLevel;
};
prototype["setPostponeDecodeLevel"] = function setPostponeDecodeLevel(postponeDecodeLevel) {
  this.postponeDecodeLevel = postponeDecodeLevel;
};
prototype["setClipRecordUser"] = function setClipRecordUser(arg0, arg1, arg2) {
  const self = this;
  if (!this.destroyed) {
    let str = "soundboardAudio";
    if ("soundboard" !== arg1) {
      let str3 = "user";
      if (self.context === constants5.STREAM) {
        str3 = "application";
      }
      let str4 = "Video";
      if ("audio" === arg1) {
        str4 = "Audio";
      }
      str = str3.concat(str4);
    }
    const conn = self.conn;
    const setClipRecordUser = conn.setClipRecordUser;
    if (setClipRecordUser != null) {
      setClipRecordUser(arg0, str, arg2);
    }
  }
};
prototype["setRemoteAudioHistory"] = function setRemoteAudioHistory(remoteAudioHistoryMs) {
  const conn = this.conn;
  conn.setTransportOptions({ remoteAudioHistoryMs });
};
prototype["setQualityDecoupling"] = function setQualityDecoupling(enableQualityDecoupling) {
  if (this.context === constants5.STREAM) {
    const conn = tmp.conn;
    const obj = { enableQualityDecoupling };
    conn.setTransportOptions(obj);
  }
};
prototype["getLocalVolume"] = function getLocalVolume(arg0) {
  let tmp2 = this.localVolumes[arg0];
  if (null != tmp2) {
    if (null == tmp2) {
      tmp2 = nativeID2;
    }
    return tmp2 / nativeID2;
  }
};
prototype["setLocalVolume"] = function setLocalVolume(arg0, arg1) {
  const self = this;
  this.localVolumes[arg0] = arg1;
  try {
    const conn = self.conn;
    conn.setLocalVolume(arg0, self.getLocalVolume(arg0));
  } catch (err) {
    const logger = tmp.logger;
    const _HermesInternal = HermesInternal;
    logger.warn("Failed to set volume for user: " + tmp3 + ": " + tmp2);
  }
};
prototype["setLocalPan"] = function setLocalPan(arg0, left, right) {
  this.localPans[arg0] = { left, right };
  const conn = this.conn;
  conn.setLocalPan(arg0, left, right);
};
prototype["isAttenuating"] = function isAttenuating() {
  return this.attenuationFactor < 1;
};
prototype["setAttenuation"] = function setAttenuation(arg0, attenuateWhileSpeakingSelf, attenuateWhileSpeakingOthers) {
  this.attenuationFactor = (100 - arg0) / 100;
  this.attenuateWhileSpeakingSelf = attenuateWhileSpeakingSelf;
  this.attenuateWhileSpeakingOthers = attenuateWhileSpeakingOthers;
  const conn = this.conn;
  conn.setTransportOptions(this.getAttenuationOptions());
};
prototype["setCanHavePriority"] = function setCanHavePriority(arg0, arg1) {
  const conn = this.conn;
  const setRemoteUserCanHavePriority = conn.setRemoteUserCanHavePriority;
  if (setRemoteUserCanHavePriority != null) {
    const result = setRemoteUserCanHavePriority(arg0, arg1);
  }
};
prototype["setBitRate"] = function setBitRate(bitrate) {
  this.setVoiceBitRate(bitrate);
};
prototype["setVoiceBitRate"] = function setVoiceBitRate(voiceBitrate) {
  const self = this;
  if (this.voiceBitrate !== voiceBitrate) {
    self.voiceBitrate = voiceBitrate;
    voiceBitrate = self.voiceBitrate;
    let bound = voiceBitrate;
    if (self.soundshareActive) {
      const _Math = Math;
      bound = Math.max(dependencyMap, voiceBitrate);
    }
    const conn = self.conn;
    const obj = { encodingVoiceBitRate: bound };
    conn.setTransportOptions(obj);
  }
};
prototype["setCameraBitRate"] = function setCameraBitRate(encodingVideoBitRate, bitrateMax, encodingVideoMinBitRate) {
  const self = this;
  if (null == encodingVideoMinBitRate) {
    if (null == bitrateMax) {
      const videoQualityManager = self.videoQualityManager;
      videoQualityManager.setQualityOverwrite({});
    }
    if (!self.hasDesktopSource()) {
      const conn = self.conn;
      const obj2 = { encodingVideoBitRate, encodingVideoMinBitRate, encodingVideoMaxBitRate: bitrateMax };
      conn.setTransportOptions(obj2);
    }
  }
  const videoQualityManager2 = self.videoQualityManager;
  let tmp2 = bitrateMax;
  if (null != encodingVideoMinBitRate) {
    tmp2 = bitrateMax;
    if (encodingVideoMinBitRate > 0) {
      tmp2 = encodingVideoMinBitRate;
    }
  }
  videoQualityManager2.setQualityOverwrite({ bitrateMin: tmp2, bitrateMax });
};
prototype["setEchoCancellation"] = function setEchoCancellation(echoCancellation) {
  this.echoCancellation = echoCancellation;
  const voiceEngine = inject.getVoiceEngine();
  voiceEngine.setTransportOptions({ echoCancellation: this.echoCancellation });
};
prototype["setNoiseSuppression"] = function setNoiseSuppression(noiseSuppression) {
  this.noiseSuppression = noiseSuppression;
  const voiceEngine = inject.getVoiceEngine();
  voiceEngine.setTransportOptions({ noiseSuppression: this.noiseSuppression });
};
prototype["setAutomaticGainControl"] = function setAutomaticGainControl(automaticGainControl) {
  this.automaticGainControl = automaticGainControl;
  const voiceEngine = inject.getVoiceEngine();
  voiceEngine.setTransportOptions({
    automaticGainControl: this.automaticGainControl.enabled,
    automaticGainControlConfig: this.automaticGainControl,
  });
};
prototype["setNoiseCancellation"] = function setNoiseCancellation(noiseCancellation) {
  this.noiseCancellation = noiseCancellation;
  const voiceEngine = inject.getVoiceEngine();
  voiceEngine.setTransportOptions({ noiseCancellation: this.noiseCancellation });
};
prototype["setNoiseCancellationDuringProcessing"] = function setNoiseCancellationDuringProcessing(
  noiseCancellationDuringProcessing,
) {
  this.noiseCancellationDuringProcessing = noiseCancellationDuringProcessing;
  const voiceEngine = inject.getVoiceEngine();
  voiceEngine.setTransportOptions({ noiseCancellationDuringProcessing: this.noiseCancellationDuringProcessing });
};
prototype["setSkipNoiseCancellationIfMuted"] = function setSkipNoiseCancellationIfMuted(enabled) {
  const voiceEngine = inject.getVoiceEngine();
  voiceEngine.setTransportOptions({ skipNoiseCancellationIfMuted: enabled });
};
prototype["setEchoReferenceMode"] = function setEchoReferenceMode(mix) {
  this.echoReferenceMode = mix;
  const voiceEngine = inject.getVoiceEngine();
  voiceEngine.setTransportOptions({ echoReferenceMode: this.echoReferenceMode });
};
prototype["getNoiseCancellation"] = function getNoiseCancellation() {
  return this.noiseCancellation;
};
prototype["setQoS"] = function setQoS(qos) {
  this.qos = qos;
  const conn = this.conn;
  conn.setTransportOptions({ qos: this.qos });
};
prototype["setSoundshareDiscardRearChannels"] = function setSoundshareDiscardRearChannels(
  soundshareDiscardRearChannels,
) {
  const conn = this.conn;
  conn.setTransportOptions({ soundshareDiscardRearChannels });
};
prototype["setInputMode"] = function setInputMode(inputMode, pttReleaseDelay) {
  const self = this;
  this.inputMode = inputMode;
  if (constants3.PUSH_TO_TALK === inputMode) {
    self.pttReleaseDelay = pttReleaseDelay.pttReleaseDelay;
  } else if (tmp.VOICE_ACTIVITY === inputMode) {
    ({
      vadThreshold: self.vadThreshold,
      vadAutoThreshold: self.vadAutoThreshold,
      vadUseKrisp: self.vadUseKrisp,
      vadLeading: self.vadLeading,
      vadTrailing: self.vadTrailing,
      vadKrispActivationThreshold: self.vadKrispActivationThreshold,
    } = pttReleaseDelay);
  } else {
    const _Error = Error;
    const _HermesInternal = HermesInternal;
    const error = new Error("Unknown Input Mode: " + inputMode);
    throw error;
  }
  const conn = self.conn;
  conn.setTransportOptions({
    inputMode: dependencyMap[self.inputMode],
    inputModeOptions: self.createInputModeOptions(),
  });
};
prototype["setSilenceThreshold"] = function setSilenceThreshold(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  voiceEngine.setNoInputThreshold(arg0);
};
prototype["setForceAudioInput"] = function setForceAudioInput(arg0) {
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = arg2;
  if (arg2 === undefined) {
    flag2 = false;
  }
  const conn = this.conn;
  conn.setPTTActive(arg0, flag, flag2);
};
prototype["setSpeakingFlags"] = function setSpeakingFlags(id, flag) {
  const self = this;
  if (null != this.conn.setRemoteUserSpeakingStatus) {
    const conn2 = self.conn;
    const result = conn2.setRemoteUserSpeakingStatus(id, flag);
  } else if (null != self.conn.setRemoteUserSpeaking) {
    const conn = self.conn;
    const result1 = conn.setRemoteUserSpeaking(id, (flag & constants6.VOICE) === constants6.VOICE);
  }
  self.handleSpeakingFlags(id, flag);
};
prototype["clearAllSpeaking"] = function clearAllSpeaking() {};
prototype["setEncryption"] = function setEncryption(mode, secretKey) {
  const logger = this.logger;
  logger.info("Selected encryption mode: " + mode);
  const conn = this.conn;
  const obj = { encryptionSettings: { mode, secretKey } };
  conn.setTransportOptions(obj);
};
prototype["setReconnectInterval"] = function setReconnectInterval(reconnectInterval) {
  this.reconnectInterval = reconnectInterval;
  const conn = this.conn;
  conn.setTransportOptions({ reconnectInterval: this.reconnectInterval });
};
prototype["setKeyframeInterval"] = function setKeyframeInterval(keyframeInterval) {
  this.keyframeInterval = keyframeInterval;
  const conn = this.conn;
  conn.setTransportOptions({ keyframeInterval: this.keyframeInterval, alwaysSendVideo: this.keyframeInterval > 0 });
};
prototype["setVideoQualityMeasurement"] = function setVideoQualityMeasurement(videoQualityMeasurement) {
  this.videoQualityMeasurement = videoQualityMeasurement;
  const conn = this.conn;
  conn.setTransportOptions({ videoQualityMeasurement: this.videoQualityMeasurement });
};
prototype["setVideoEncoderExperiments"] = function setVideoEncoderExperiments(videoEncoderExperiments) {
  this.videoEncoderExperiments = videoEncoderExperiments;
  const conn = this.conn;
  conn.setTransportOptions({ videoEncoderExperiments: this.videoEncoderExperiments });
};
prototype["setVideoEncoderLatencyProfile"] = function setVideoEncoderLatencyProfile(videoEncoderLatencyProfile) {
  const conn = this.conn;
  conn.setTransportOptions({ videoEncoderLatencyProfile });
};
prototype["setSingleCpuCopy"] = function setSingleCpuCopy(enabled) {
  this.singleCpuCopy = enabled;
  const conn = this.conn;
  conn.setTransportOptions({ singleCpuCopy: this.singleCpuCopy });
};
prototype["setAvx512EntropyHistogram"] = function setAvx512EntropyHistogram(isAvx512EntropyHistogramEnabled) {
  const voiceEngine = inject.getVoiceEngine();
  const setAvx512EntropyHistogram = voiceEngine.setAvx512EntropyHistogram;
  if (setAvx512EntropyHistogram != null) {
    const result = setAvx512EntropyHistogram(isAvx512EntropyHistogramEnabled);
  }
};
prototype["setAudioLatencyMeasurement"] = function setAudioLatencyMeasurement(audioLatencyMeasurement) {
  const conn = this.conn;
  conn.setTransportOptions({ audioLatencyMeasurement });
};
prototype["setAudioVideoOverridesTransport"] = function setAudioVideoOverridesTransport(overrideDeniedVideoCodecs) {
  const self = this;
  let someResult =
    null != overrideDeniedVideoCodecs.overrideDeniedVideoCodecs &&
    overrideDeniedVideoCodecs.overrideDeniedVideoCodecs !== self.lastOverrideCodecDenylist;
  const obj = {};
  if (someResult) {
    obj.overrideDeniedVideoCodecs = overrideDeniedVideoCodecs.overrideDeniedVideoCodecs;
  }
  if (
    null != overrideDeniedVideoCodecs.overrideDeniedVideoEncoders &&
    overrideDeniedVideoCodecs.overrideDeniedVideoEncoders !== self.lastOverrideEncoderDenylist
  ) {
    obj.overrideDeniedVideoEncoders = overrideDeniedVideoCodecs.overrideDeniedVideoEncoders;
  }
  if (
    null != overrideDeniedVideoCodecs.captureOverrides &&
    overrideDeniedVideoCodecs.captureOverrides !== self.lastCaptureOverrides
  ) {
    obj.captureOverrides = overrideDeniedVideoCodecs.captureOverrides;
  }
  let tmp4 = someResult;
  if (!someResult) {
    tmp4 = tmp2;
  }
  if (!tmp4) {
    tmp4 = tmp3;
  }
  if (tmp4) {
    const conn = self.conn;
    conn.setTransportOptions(obj);
  }
  if (someResult) {
    self.lastOverrideCodecDenylist = overrideDeniedVideoCodecs.overrideDeniedVideoCodecs;
  }
  if (
    null != overrideDeniedVideoCodecs.overrideDeniedVideoEncoders &&
    overrideDeniedVideoCodecs.overrideDeniedVideoEncoders !== self.lastOverrideEncoderDenylist
  ) {
    self.lastOverrideEncoderDenylist = overrideDeniedVideoCodecs.overrideDeniedVideoEncoders;
  }
  if (
    null != overrideDeniedVideoCodecs.captureOverrides &&
    overrideDeniedVideoCodecs.captureOverrides !== self.lastCaptureOverrides
  ) {
    self.lastCaptureOverrides = overrideDeniedVideoCodecs.captureOverrides;
  }
  let tmp6 = someResult;
  if (!someResult) {
    tmp6 = tmp2;
  }
  if (tmp6) {
    self.videoEncoderFallbackPending = false;
    const videoDecoderFallbackSent = self.videoDecoderFallbackSent;
    videoDecoderFallbackSent.clear();
  }
  if (someResult) {
    if (self.initialCodecs.length > 0) {
      if (self.lastOverrideCodecDenylist.length > 0) {
        const _Set = Set;
        const parts = self.lastOverrideCodecDenylist.split(",");
        new Set(parts.map((item) => item.trim().toUpperCase()));
      }
      const initialCodecs = self.initialCodecs;
      const mapped = initialCodecs.map((item) => {
        const merged = Object.assign(item);
        return {};
      });
      const found = mapped.filter((type) => {
        let tmp = "video" !== type.type;
        if (!tmp) {
          tmp = null == set;
        }
        if (!tmp) {
          tmp = "VP8" === type.name;
        }
        if (!tmp) {
          tmp = "VP9" === type.name;
        }
        if (!tmp) {
          tmp = !set.has(type.name);
        }
        return tmp;
      });
      const _Set2 = Set;
      const codecs = self.codecs;
      const found1 = codecs.filter((type) => "video" === type.type && type.encode);
      const set1 = new Set(found1.map((name) => name.name));
      const _Set3 = Set;
      const found2 = found.filter((type) => "video" === type.type && type.encode);
      items = [];
      HermesBuiltin.arraySpread(set1, 0);
      self.codecs = found;
      if (someResult) {
        someResult = items.some((item) => !set2.has(item));
      }
      if (someResult) {
        const _performance = performance;
        self.overrideCodecResetAt = performance.now();
      }
      self.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.VideoEncoderFallback, self.codecs);
      const set2 = new Set(found2.map((name) => name.name));
    }
  }
};
prototype["setVideoBroadcast"] = function setVideoBroadcast(self) {
  self = this;
  if (this.selfVideo !== self) {
    self.selfVideo = self;
    const result = self.applyVideoTransportOptions();
  }
};
prototype["setGoLiveSource"] = function setGoLiveSource(quality) {
  let result3 = quality;
  ({ resolution, frameRate } = quality.quality);
  if (resolution <= 480) {
    let result = (resolution / 3) * 4;
  } else {
    result = (resolution / 9) * 16;
  }
  if (null != result3.desktopDescription) {
    let id1 = result3.desktopDescription.id;
  } else {
    id1 = null;
    if (null != result3.cameraDescription) {
      const _HermesInternal = HermesInternal;
      id1 = "" + result3.cameraDescription.videoDeviceGuid + ":" + result3.cameraDescription.audioDeviceGuid;
    }
  }
  const self = this;
  if (this.goLiveSourceIdentifier !== id1) {
    self.goLiveSourceIdentifier = id1;
    if (null != self.conn.setDesktopSource) {
      if (null != result3.desktopDescription) {
        const desktopDescription = result3.desktopDescription;
        ({
          id,
          useVideoHook,
          useGraphicsCaptureApiLevel,
          useCaptureDeviceForEncode,
          useGraphicsCapture,
          useQuartzCapturer,
          allowScreenCaptureKit,
          videoHookStaleFrameTimeoutMs,
          graphicsCaptureStaleFrameTimeoutMs,
          hdrCaptureMode,
          enableGlobalFramePoolLock,
          useGraphicsCaptureDirtyRegions,
          videoHookAllowDx12,
          minCaptureWidth,
          minCaptureHeight,
        } = desktopDescription);
        self.setSoundshareSource(desktopDescription.soundshareId, desktopDescription.useLoopback);
        if (null != id) {
          let parts = id.split(":");
        } else {
          parts = ["", ""];
        }
        [tmp9, tmp10] = parts;
        if (null != id) {
          const logger2 = self.logger;
          const str1 = useVideoHook.toString();
          let str13;
          if (useGraphicsCapture != null) {
            str13 = useGraphicsCapture.toString();
          }
          let str14;
          if (useGraphicsCaptureApiLevel != null) {
            str14 = useGraphicsCaptureApiLevel.toString();
          }
          let str15;
          if (useCaptureDeviceForEncode != null) {
            str15 = useCaptureDeviceForEncode.toString();
          }
          const _HermesInternal2 = HermesInternal;
          logger2.info(
            "capturing desktop (type: " +
              tmp9 +
              ", handle: " +
              tmp10 +
              ", use-video-hook: " +
              str1 +
              ", use-graphics-capture: " +
              str13 +
              ", use-graphics-capture-api-level: " +
              str14 +
              ", use-capture-device-for-encode: " +
              str15 +
              ").",
          );
        } else {
          const logger = self.logger;
          logger.info("capturing desktop (type: <stop>).");
        }
        if (null != self.conn.setDesktopSourceWithOptions) {
          if (null != id) {
            const result1 = self.setDesktopEncodingOptions(result, resolution, frameRate);
            const conn3 = self.conn;
            const obj = {
              type: tmp9,
              sourceId: tmp10,
              useVideoHook,
              useGraphicsCapture,
              useGraphicsCaptureApiLevel,
              useCaptureDeviceForEncode,
              useQuartzCapturer,
              allowScreenCaptureKit,
              videoHookStaleFrameTimeoutMs,
              graphicsCaptureStaleFrameTimeoutMs,
              hdrCaptureMode,
              enableGlobalFramePoolLock,
              useGraphicsCaptureDirtyRegions,
              videoHookAllowDx12,
              minCaptureWidth,
              minCaptureHeight,
            };
            const result2 = conn3.setDesktopSourceWithOptions(obj);
          } else {
            const conn2 = self.conn;
            conn2.clearDesktopSource();
          }
        } else {
          const conn = self.conn;
          const _HermesInternal3 = HermesInternal;
          conn.setDesktopSource("wumpus-" + tmp10, useVideoHook, tmp9);
        }
        const tmp8 = _slicedToArray(parts, 2);
      } else if (null != result3.cameraDescription) {
        const conn4 = self.conn;
        ({ videoDeviceGuid: obj2.videoInputDeviceId, audioDeviceGuid: obj2.audioInputDeviceId } =
          result3.cameraDescription);
        conn4.setGoLiveDevices({ videoInputDeviceId: null, audioInputDeviceId: null });
        const obj3 = { videoInputDeviceId: null, audioInputDeviceId: null };
      }
      result3 = self.setDesktopEncodingOptions(result, resolution, frameRate);
    }
  } else {
    const result4 = self.setDesktopEncodingOptions(result, resolution, frameRate);
    if (null != result3.desktopDescription) {
      const soundshareId = result3.desktopDescription.soundshareId;
      if (self.soundshareId !== soundshareId) {
        self.setSoundshareSource(soundshareId, tmp29);
      }
    }
  }
};
prototype["clearGoLiveDevices"] = function clearGoLiveDevices() {
  if (null != this.conn.clearGoLiveDevices) {
    const conn = this.conn;
    conn.clearGoLiveDevices();
  }
};
prototype["clearDesktopSource"] = function clearDesktopSource() {
  const self = this;
  this.goLiveSourceIdentifier = null;
  if (null != this.conn.clearDesktopSource) {
    const conn2 = self.conn;
    conn2.clearDesktopSource();
  } else {
    const conn = self.conn;
    conn.setDesktopSource("", false, "");
  }
};
prototype["setDesktopSourceStatusCallback"] = function setDesktopSourceStatusCallback(arg0) {
  const conn = this.conn;
  if (conn.setDesktopSourceStatusCallback != null) {
    const result = setDesktopSourceStatusCallback(arg0);
  }
};
prototype["hasDesktopSource"] = function hasDesktopSource() {
  return null != this.goLiveSourceIdentifier;
};
prototype["setDesktopEncodingOptions"] = function setDesktopEncodingOptions(width, resolution, frameRate) {
  const self = this;
  if (!this.destroyed) {
    const size = { width, height: resolution, framerate: frameRate };
    self.lastDesktopEncodingOptions = size;
    const size1 = { width, height: resolution, framerate: frameRate, videoCodec: self.currentVideoCodec };
    const calcMaxBitrateFuncResult = self.calcMaxBitrateFunc(size1);
    if (null != calcMaxBitrateFuncResult) {
      const size2 = { width, height: resolution, framerate: frameRate };
      const videoQualityManager = self.videoQualityManager;
      const quality = videoQualityManager.getQuality();
      const VideoQuality = VideoQualityManager.VideoQuality;
      const equalsResult = VideoQuality.equals(size2, quality.capture);
      let tmp12 = !equalsResult;
      if (equalsResult) {
        tmp12 = quality.bitrateMax !== calcMaxBitrateFuncResult;
      }
      const videoStreamParameters = self.videoStreamParameters;
      let num5 = videoStreamParameters.findIndex((quality) => quality.quality === closure_1_11);
      if (-1 === num5) {
        num5 = 0;
      }
      if (tmp12) {
        const videoQualityManager2 = self.videoQualityManager;
        const obj = { capture: size2, encode: size2, bitrateMax: calcMaxBitrateFuncResult };
        videoQualityManager2.setGoliveQuality(obj);
        if (self.videoStreamParameters.length <= num5) {
          const Video = discord_common_BaseConnectionEvent.BaseConnectionEvent.Video;
          ({ userId, audioSSRC } = self);
          const ssrc = self.videoStreamParameters[num5].ssrc;
          const ssrc2 = self.videoStreamParameters[num5].ssrc;
          let num8 = 0;
          if (null != ssrc2) {
            num8 = 0;
            if (0 !== ssrc2) {
              num8 = ssrc2 + 1;
            }
          }
          self.emit(Video, userId, null, audioSSRC, ssrc, num8, self.videoStreamParameters);
          const conn = self.conn;
          conn.setTransportOptions(self.applyQualityConstraints().constraints);
        } else {
          if (0 !== width) {
            const size3 = { type: constants7.FIXED, width, height: resolution };
            tmp14.maxResolution = size3;
            self.videoStreamParameters[num5].maxFrameRate = frameRate;
            self.videoStreamParameters[num5].maxBitrate = calcMaxBitrateFuncResult;
          }
          const SOURCE = constants7.SOURCE;
        }
      }
    } else if (0 !== resolution) {
      if (resolution <= 720) {
      }
    }
  }
};
prototype["setSDP"] = function setSDP() {};
prototype["setRemoteVideoSinkWants"] = function setRemoteVideoSinkWants(_remoteVideoSinkWants) {
  this.remoteVideoSinkWants = _remoteVideoSinkWants;
  this.updateVideoQuality(React6);
};
prototype["setLocalVideoSinkWants"] = function setLocalVideoSinkWants(localVideoSinkWants) {
  const self = this;
  localVideoSinkWants = this.localVideoSinkWants;
  const entries = Object.entries(this.remoteVideoSSRCs);
  while (tmp2 !== undefined) {
    let tmp5 = _slicedToArray(tmp3, 2);
    [tmp6, tmp7] = tmp5;
    let num = 0;
    let num2 = 0;
    for (const item10032 of tmp7) {
      let tmp12;
      if (localVideoSinkWants != null) {
        tmp12 = localVideoSinkWants[item10032];
      }
      num = num + tmp12;
      let tmp15;
      if (arg0 != null) {
        tmp15 = arg0[item10032];
      }
      num2 = num2 + tmp15;
      continue;
    }
    let tmp18 = 0 === num;
    if (tmp18) {
      tmp18 = 0 !== num2;
    }
    if (tmp18) {
      let conn = self.conn;
      let setDisableLocalVideo = conn.setDisableLocalVideo;
      if (setDisableLocalVideo != null) {
        let setDisableLocalVideoResult = setDisableLocalVideo(tmp6, false);
      }
    }
    let tmp23 = 0 !== num;
    if (tmp23) {
      tmp23 = 0 === num2;
    }
    if (tmp23) {
      let conn2 = self.conn;
      let setDisableLocalVideo2 = conn2.setDisableLocalVideo;
      if (setDisableLocalVideo2 != null) {
        let result = setDisableLocalVideo2(tmp6, true);
      }
    }
    continue;
  }
  self.localVideoSinkWants = localVideoSinkWants;
  tmp2 = entries[Symbol.iterator]();
};
prototype["setAvSyncEnabled"] = function setAvSyncEnabled(arg0, arg1) {
  const conn = this.conn;
  const setAvSyncEnabled = conn.setAvSyncEnabled;
  if (setAvSyncEnabled != null) {
    setAvSyncEnabled(arg0, arg1);
  }
};
prototype["startSamplesLocalPlayback"] = function startSamplesLocalPlayback(arg0, numberOfChannels, items, fn) {
  if (numberOfChannels.numberOfChannels > 2) {
    fn(2, "Too many channels");
  } else if (null != this.conn.startSamplesLocalPlayback) {
    items = [];
    let num2 = 0;
    if (0 < numberOfChannels.numberOfChannels) {
      do {
        let arr = items.push(numberOfChannels.getChannelData(num2));
        num2 = num2 + 1;
        numberOfChannels = numberOfChannels.numberOfChannels;
      } while (num2 < numberOfChannels);
    }
    const conn = tmp11.conn;
    const obj = { sampleRate: numberOfChannels.sampleRate, volume: items };
    const result = conn.startSamplesLocalPlayback(arg0, obj, items, fn);
  } else {
    fn(3, "Not supported");
  }
};
prototype["stopAllSamplesLocalPlayback"] = function stopAllSamplesLocalPlayback() {
  const conn = this.conn;
  const stopAllSamplesLocalPlayback = conn.stopAllSamplesLocalPlayback;
  if (stopAllSamplesLocalPlayback != null) {
    const result = stopAllSamplesLocalPlayback();
  }
};
prototype["stopSamplesLocalPlayback"] = function stopSamplesLocalPlayback(arg0) {
  const conn = this.conn;
  const stopSamplesLocalPlayback = conn.stopSamplesLocalPlayback;
  if (stopSamplesLocalPlayback != null) {
    const result = stopSamplesLocalPlayback(arg0);
  }
};
prototype["setBandwidthEstimationExperiments"] = function setBandwidthEstimationExperiments(mediaEngineExperiments) {
  const conn = this.conn;
  conn.setTransportOptions({ bandwidthEstimationExperiments: mediaEngineExperiments });
};
prototype["updateVideoQualityCore"] = function updateVideoQualityCore(arg0) {
  const self = this;
  if (this.videoSupported) {
    if (!self.destroyed) {
      const conn = self.conn;
      conn.setTransportOptions(arg0);
    }
  }
};
prototype["setStreamParameters"] = function setStreamParameters(arg0) {
  closure_1 = arg0;
  const self = this;
  return new Promise((fn, arg1) => {
    closure_0 = arg1;
    function _loop(iter) {
      const findIndexResult = closure_1.findIndex((rid) => rid.rid === iter.rid);
      if (-1 === findIndexResult) {
        const _Error = Error;
        const error = new Error("Invalid rid");
        iter(error);
        return { v: "fileBytes" };
      } else {
        items = [];
        if (!_modDef1413(self.videoStreamParameters[findIndexResult], closure_1[findIndexResult])) {
          const obj = {};
          const merged = Object.assign(closure_1[findIndexResult]);
          self.videoStreamParameters[findIndexResult] = obj;
          const obj2 = {};
          const merged1 = Object.assign(closure_1[findIndexResult]);
          items.push(obj2);
        }
        const conn = self.conn;
        const obj3 = { streamParameters: items };
        conn.setTransportOptions(obj3);
      }
    }
    const iter = self.videoStreamParameters[Symbol.iterator]();
    while (iter !== undefined) {
      let _loopResult = _loop(iter.next());
      if (_loopResult) {
        iter.return();
        return _loopResult.v;
      }
    }
    fn();
  });
};
prototype["applyVideoTransportOptions"] = function applyVideoTransportOptions() {
  let self = this;
  if (this.videoSupported) {
    let hasDesktopSourceResult = self.hasDesktopSource();
    if (hasDesktopSourceResult) {
      hasDesktopSourceResult = self.videoStreamParameters.length > 0;
    }
    let flag = false;
    if (hasDesktopSourceResult) {
      const maxResolution = self.videoStreamParameters[0].maxResolution;
      let type;
      if (maxResolution != null) {
        type = maxResolution.type;
      }
      flag = type === constants7.SOURCE;
    }
    const conn = self.conn;
    if (!self.hasDesktopSource()) {
      const obj = { encodingVideoDegradationPreference: self.videoDegradationPreference };
      conn.setTransportOptions(self.applyQualityConstraints(obj).constraints);
      const conn2 = self.conn;
      self = conn2.setVideoBroadcast(self.selfVideo);
    }
  }
};
prototype["chooseEncryptionMode"] = function chooseEncryptionMode(modes, arg1) {
  const iter = arg1[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    let obj = modes[Symbol.iterator]();
    while (obj !== undefined) {
      if (tmp2 === tmp5) {
        obj.return();
        iter.return();
        return tmp2;
      }
    }
    continue;
  }
  return "xsalsa20_poly1305";
};
prototype["getUserOptions"] = function getUserOptions() {
  const self = this;
  const keys = Object.keys(this.remoteAudioSSRCs);
  return keys.map((id) => {
    let num = 0;
    if (undefined !== self.remoteVideoSSRCs[id]) {
      num = 0;
      if (self.remoteVideoSSRCs[id].length > 0) {
        num = self.remoteVideoSSRCs[id][0];
      }
    }
    const obj2 = {
      id,
      ssrc: self.remoteAudioSSRCs[id],
      videoSsrc: num,
      videoSsrcs: self.remoteVideoSSRCs[id],
      rtxSsrc: null,
      mute: null,
      volume: null,
    };
    let num2 = 0;
    if (null != num) {
      num2 = 0;
      if (0 !== num) {
        num2 = num + 1;
      }
    }
    obj2.rtxSsrc = num2;
    obj2.mute = self.getLocalMute(id);
    obj2.volume = self.getLocalVolume(id);
    return obj2;
  });
};
prototype["createInputModeOptions"] = function createInputModeOptions() {
  const self = this;
  const inputMode = this.inputMode;
  if (constants3.VOICE_ACTIVITY === inputMode) {
    const obj3 = {
      vadThreshold: self.vadThreshold,
      vadAutoThreshold: null,
      vadUseKrisp: null,
      vadLeading: null,
      vadTrailing: null,
      vadKrispActivationThreshold: null,
    };
    const VADAggressiveness = discord_common_VoiceEngine.VADAggressiveness;
    obj3.vadAutoThreshold = self.vadAutoThreshold ? VADAggressiveness.VERY_AGGRESSIVE : VADAggressiveness.DISABLED;
    ({
      vadUseKrisp: obj2.vadUseKrisp,
      vadLeading: obj2.vadLeading,
      vadTrailing: obj2.vadTrailing,
      vadKrispActivationThreshold: obj2.vadKrispActivationThreshold,
    } = self);
    return obj3;
  } else if (tmp.PUSH_TO_TALK === inputMode) {
    const obj = { pttReleaseDelay: self.pttReleaseDelay };
    return obj;
  } else {
    const _Error = Error;
    const _HermesInternal = HermesInternal;
    const error = new Error("Unknown Input Mode: " + self.inputMode);
    throw error;
  }
};
prototype["getAttenuationOptions"] = function getAttenuationOptions() {
  return {
    attenuation: this.isAttenuating(),
    attenuationFactor: this.attenuationFactor,
    attenuateWhileSpeakingSelf: this.attenuateWhileSpeakingSelf,
    attenuateWhileSpeakingOthers: this.attenuateWhileSpeakingOthers,
  };
};
prototype["getCodecParams"] = function getCodecParams(name, arg1) {
  if (name !== H264.H264) {
    let obj2 = {};
  } else if (arg1) {
    obj2 = { "level-asymmetry-allowed": "1", "packetization-mode": "1", "profile-level-id": "42e034" };
  } else {
    let str = "4d0033";
    if ("android" === obj.getVoiceEngine().platform) {
      str = "42e01f";
    }
    obj2 = { "level-asymmetry-allowed": "1", "packetization-mode": "1", "profile-level-id": str };
    obj = inject;
  }
  return obj2;
};
prototype["getCodecOptions"] = function getCodecOptions(name, H264, context) {
  const self = this;
  closure_0 = name;
  const codecs = this.codecs;
  const found = codecs.find((name) => name.name === closure_0);
  let num;
  if (found != null) {
    num = found.payloadType;
  }
  if (num == null) {
    num = 0;
  }
  const audioEncoder = { type: num, name, freq: 48000, pacsize: 960, channels: 1, rate: 64000 };
  const codecs1 = self.codecs;
  const found1 = codecs1.filter((type) => "audio" === type.type);
  const audioDecoders = found1.map((name) => {
    let num;
    if (name != null) {
      num = name.payloadType;
    }
    if (num == null) {
      num = 0;
    }
    return { type: num, name: name.name, freq: 48000, channels: 2, params: { stereo: "1" } };
  });
  if (context === constants5.STREAM) {
    audioEncoder.channels = 2;
  }
  const videoDecoders = [];
  let obj = { name: "", type: 0, rtxType: 0, params: {} };
  const iter = self.codecs[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp4 = nextResult;
    if (nextResult.name !== name) {
      let obj2 = { name: null, type: null, rtxType: null, params: null };
      let obj5 = VideoCodecUtils;
      obj2.name = obj5.codecNameToPayloadName(tmp4.name);
      let num3;
      if (tmp4 != null) {
        num3 = tmp4.payloadType;
      }
      if (num3 == null) {
        num3 = 0;
      }
      obj2.type = num3;
      let num4;
      if (tmp4 != null) {
        num4 = tmp4.rtxPayloadType;
      }
      if (num4 == null) {
        num4 = 0;
      }
      obj2.rtxType = num4;
      obj2.params = self.getCodecParams(tmp4.name, true);
      let tmp7 = obj2;
      let experimentFlags = self.experimentFlags;
      if (experimentFlags.has(constants.RESET_DECODER_ON_ERRORS)) {
        tmp7.params["reset-on-errors"] = "1";
      }
      let experimentFlags2 = self.experimentFlags;
      if (experimentFlags2.has(constants.SOFTWARE_FALLBACK_ON_ERRORS)) {
        tmp7.params["fallback-after-errors"] = "3";
      }
      let experimentFlags3 = self.experimentFlags;
      if (experimentFlags3.has(constants.SOFTWARE_FALLBACK_ON_CONSECUTIVE_ERRORS)) {
        tmp7.params["fallback-on-consecutive-errors"] = "1";
      }
      let experimentFlags4 = self.experimentFlags;
      if (experimentFlags4.has(constants.SIGNAL_AV1_HARDWARE_DECODE)) {
        tmp7.params["hardware-av1-decode"] = "1";
      }
      name = tmp7.name;
      tmp7.params["hardware-h264"] = "1";
      let experimentFlags5 = self.experimentFlags;
      if (experimentFlags5.has(constants.USE_LIBOPENH264_DECODER)) {
        let tmp25Result = inject;
        let openH264LibraryPath = tmp25Result.getOpenH264LibraryPath();
        if (null != openH264LibraryPath) {
          tmp7.params.libopenh264 = "1";
          tmp7.params["libopenh264-path"] = tmp15;
        }
      }
      let arr = videoDecoders.push(tmp7);
      if (tmp4.name === H264) {
        let obj3 = {};
        let merged = Object.assign(tmp7);
        obj3.params = self.getCodecParams(tmp4.name, false);
        obj = obj3;
        let experimentFlags9 = self.experimentFlags;
        if (experimentFlags9.has(constants.VIDEOTOOLBOX_RATE_CONTROL)) {
          obj.params["fixed-rate-presentation-timestamps"] = "1";
        }
        let experimentFlags6 = self.experimentFlags;
        if (experimentFlags6.has(constants.LOW_LATENCY_RATE_CONTROL)) {
          obj.params["low-latency-rate-control"] = "1";
        }
        let experimentFlags7 = self.experimentFlags;
        if (experimentFlags7.has(constants.WMF_GPU_ENCODE)) {
          obj.params["wmf-gpu"] = "1";
        }
        let experimentFlags8 = self.experimentFlags;
        if (experimentFlags8.has(constants.INTEL_GPU_DISABLE)) {
          obj.params["intel-gpu"] = "0";
        }
      }
    }
    continue;
  }
  return { videoEncoder: obj, videoDecoders, audioEncoder, audioDecoders };
};
prototype["getConnectionTransportOptions"] = function getConnectionTransportOptions() {
  const self = this;
  const obj = {
    selfMute: this.selfMute,
    inputMode: dependencyMap[this.inputMode],
    inputModeOptions: this.createInputModeOptions(),
    minimumJitterBufferLevel: this.minimumJitterBufferLevel,
    postponeDecodeLevel: this.postponeDecodeLevel,
  };
  const merged = Object.assign(this.getAttenuationOptions());
  obj.fec = true;
  obj.packetLossRate = 0.3;
  obj.qos = this.qos;
  obj.prioritySpeakerDucking = prioritySpeakerDucking;
  obj.encodingVoiceBitRate = this.voiceBitrate;
  obj.callBitRate = callBitRate;
  obj.callMinBitRate = callMinBitRate;
  obj.callMaxBitRate = callMaxBitRate;
  ({ videoDegradationPreference: obj.encodingVideoDegradationPreference, reconnectInterval: obj.reconnectInterval } =
    this);
  let supportsFeatureResult = inject.supportsFeature(constants8.VIDEO_EFFECTS);
  if (supportsFeatureResult) {
    supportsFeatureResult = self.context === constants5.STREAM;
  }
  if (supportsFeatureResult) {
    obj.enableVideoEffects = true;
  }
  let hasItem = self.context === constants5.STREAM;
  if (hasItem) {
    const experimentFlags = self.experimentFlags;
    hasItem = experimentFlags.has(constants.STREAM_OPUS_DTX);
  }
  if (hasItem) {
    obj.dtx = true;
  }
  return obj;
};
prototype["setStream"] = function setStream() {
  const error = new Error("Method not implemented.");
  throw error;
};
prototype["getUserIdBySsrc"] = function getUserIdBySsrc() {};
prototype["prepareSecureFramesTransition"] = function prepareSecureFramesTransition(lastPreparedTransitionId, v, arg2) {
  const self = this;
  if (0 === lastPreparedTransitionId) {
    self.lastExecutedTransitionId = -1;
    self.lastPreparedTransitionId = -1;
  }
  self.lastPreparedTransitionId = lastPreparedTransitionId;
  const conn = self.conn;
  const prepareSecureFramesTransition = conn.prepareSecureFramesTransition;
  if (prepareSecureFramesTransition != null) {
    const result = prepareSecureFramesTransition(lastPreparedTransitionId, v, arg2);
  }
};
prototype["prepareSecureFramesEpoch"] = function prepareSecureFramesEpoch(_1, v, trueChannelId) {
  const conn = this.conn;
  const prepareSecureFramesEpoch = conn.prepareSecureFramesEpoch;
  if (prepareSecureFramesEpoch != null) {
    const result = prepareSecureFramesEpoch(_1, v, trueChannelId);
  }
};
prototype["executeSecureFramesTransition"] = function executeSecureFramesTransition(lastExecutedTransitionId, arg1) {
  closure_0 = arg1;
  function answer(channelId) {
    if (!c1) {
      c1 = true;
      if (closure_0 != null) {
        tmp(channelId);
      }
    }
  }
  c1 = false;
  try {
    const self = this;
    if (-1 !== this.lastExecutedTransitionId) {
      if (-1 !== self.lastPreparedTransitionId) {
        if (self.lastPreparedTransitionId >= self.lastExecutedTransitionId) {
          let tmp4 = lastExecutedTransitionId > self.lastExecutedTransitionId;
          if (tmp4) {
            tmp4 = lastExecutedTransitionId <= self.lastPreparedTransitionId;
          }
          let tmp3 = tmp4;
        } else {
          tmp3 = lastExecutedTransitionId > self.lastExecutedTransitionId;
          if (!tmp3) {
            tmp3 = lastExecutedTransitionId <= self.lastPreparedTransitionId;
          }
        }
        if (!tmp3) {
          const _HermesInternal = HermesInternal;
          const combined =
            "Skipping invalid transition " +
            lastExecutedTransitionId +
            " outside of range (" +
            self.lastExecutedTransitionId +
            "-" +
            self.lastPreparedTransitionId +
            "]";
          const logger = self.logger;
          logger.warn(combined);
          const _Error = Error;
          const error = new Error(combined);
          throw error;
        }
      }
    }
    self.lastExecutedTransitionId = lastExecutedTransitionId;
    const conn = self.conn;
    const executeSecureFramesTransition = conn.executeSecureFramesTransition;
    if (self.passSecureFramesExecuteCallback) {
      if (null == executeSecureFramesTransition) {
        answer("ignored");
      } else {
        const conn2 = self.conn;
        const result = conn2.executeSecureFramesTransition(lastExecutedTransitionId, (arg0) => {
          let str = "ignored";
          if (arg0) {
            str = "applied";
          }
          if (!c1) {
            c1 = true;
            if (closure_0 != null) {
              tmp(str);
            }
          }
        });
      }
    } else {
      if (executeSecureFramesTransition != null) {
        const result1 = executeSecureFramesTransition(lastExecutedTransitionId);
      }
      answer("unreported");
    }
  } catch (tmp19) {
    tmp("ignored");
    throw tmp19;
  }
};
prototype["getMLSKeyPackage"] = function getMLSKeyPackage(arg0) {
  const conn = this.conn;
  const getMLSKeyPackage = conn.getMLSKeyPackage;
  if (getMLSKeyPackage != null) {
    const mLSKeyPackage = getMLSKeyPackage(arg0);
  }
};
prototype["updateMLSExternalSender"] = function updateMLSExternalSender(arg0) {
  const conn = this.conn;
  const updateMLSExternalSender = conn.updateMLSExternalSender;
  if (updateMLSExternalSender != null) {
    const result = updateMLSExternalSender(arg0);
  }
};
prototype["processMLSProposals"] = function processMLSProposals(arg0, arg1) {
  const conn = this.conn;
  const processMLSProposals = conn.processMLSProposals;
  if (processMLSProposals != null) {
    processMLSProposals(arg0, arg1);
  }
};
prototype["prepareMLSCommitTransition"] = function prepareMLSCommitTransition(lastPreparedTransitionId, arg1, arg2) {
  closure_0 = arg2;
  this.lastPreparedTransitionId = lastPreparedTransitionId;
  const conn = this.conn;
  const prepareMLSCommitTransition = conn.prepareMLSCommitTransition;
  if (prepareMLSCommitTransition != null) {
    const result = prepareMLSCommitTransition(lastPreparedTransitionId, arg1, (arg0, arg1, changes) =>
      closure_0(arg0, arg1, RosterUpdate.toRosterUpdate(changes)),
    );
  }
};
prototype["processMLSWelcome"] = function processMLSWelcome(lastPreparedTransitionId, arg1, arg2) {
  closure_0 = arg2;
  this.lastPreparedTransitionId = lastPreparedTransitionId;
  const conn = this.conn;
  const processMLSWelcome = conn.processMLSWelcome;
  if (processMLSWelcome != null) {
    processMLSWelcome(lastPreparedTransitionId, arg1, (arg0, arg1, changes) =>
      closure_0(arg0, arg1, RosterUpdate.toRosterUpdate(changes)),
    );
  }
};
prototype["presentDesktopSourcePicker"] = function presentDesktopSourcePicker(arg0) {
  const conn = this.conn;
  const presentDesktopSourcePicker = conn.presentDesktopSourcePicker;
  if (presentDesktopSourcePicker != null) {
    const result = presentDesktopSourcePicker(arg0);
  }
};
prototype["mergeUsers"] = function mergeUsers(items4) {
  const conn = this.conn;
  conn.mergeUsers(items4);
  this.emit(discord_common_BaseConnectionEvent.BaseConnectionEvent.UsersMerged, items4);
};
let size = fn(2);
let result = size.fileFinishedImporting("../discord_common/js/packages/media-engine/native/Connection.tsx");

export default Connection;
