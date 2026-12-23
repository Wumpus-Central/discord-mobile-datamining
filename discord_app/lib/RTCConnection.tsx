// discord_app/lib/RTCConnection.tsx
import LoggerDefault from "../modules/debug/Logger.tsx";
import debounceDefault from "../../_runtime/00551_debounce.js";
import BackoffDefault from "../../discord_common/js/packages/backoff/Backoff.tsx";
import DispatcherDefault from "../Dispatcher.tsx";
import util from "../intl/index.native.tsx";
import SentryUtilsDefault from "../utils/SentryUtils.native.tsx";
import MurmurHashV3Default from "../../_runtime/01254_MurmurHashV3.js";
import AnalyticsUtilsDefault from "../utils/AnalyticsUtils.tsx";
import v1 from "../../_runtime/01273_v1.js";
import PlatformUtils from "../utils/PlatformUtils.tsx";
import URLUtilsDefault from "../utils/URLUtils.tsx";
import FlagUtils from "../../discord_common/js/shared/utils/FlagUtils.tsx";
import NetworkUtilsDefault from "../utils/NetworkUtils.tsx";
import RTCControlSocket from "RTCControlSocket.tsx";
import DiscordNativeDefault from "DiscordNative.tsx";
import CrossPlatformNativeUtilsDefault from "../utils/CrossPlatformNativeUtils.native.tsx";
import TimeUtils from "../../discord_common/js/packages/time-utils/TimeUtils.tsx";
import flatRestDefault from "../../_runtime/05670_flatRest.js";
import DaveKeyHolderRosterDefault from "../modules/rtc/DaveKeyHolderRoster.tsx";
import DaveKeyHolderLingerTrackerDefault from "../modules/rtc/DaveKeyHolderLingerTracker.tsx";
import DaveJoinTimerDefault from "../modules/rtc/DaveJoinTimer.tsx";
import DaveRecipientTrackerDefault from "../modules/rtc/DaveRecipientTracker.tsx";
import RTCMediaSinkWantsManagerDefault from "RTCMediaSinkWantsManager.tsx";
import WindowVisibilityVideoManager3 from "WindowVisibilityVideoManager.tsx";
import GoLiveQualityManagerDefault from "../modules/go_live/GoLiveQualityManager.tsx";
import setShouldRecordNextConnectionDefault from "../modules/rtc_debug/setShouldRecordNextConnection.tsx";
import RTCConnectionEvent from "RTCConnectionEvent.tsx";
import DesktopGeneralPerfExperiment from "../modules/desktop_perf/DesktopGeneralPerfExperiment.tsx";
import ProportionalVadIndicatorExperimentDefault from "../modules/calls/ProportionalVadIndicatorExperiment.tsx";
import VoiceQualityScoringExperiment2 from "../modules/media_engine/VoiceQualityScoringExperiment.tsx";
import BrowserTransceiverPaddingRemovalExperiment2 from "../modules/media_engine/BrowserTransceiverPaddingRemovalExperiment.tsx";
import WebScreenShareAudioExperiment2 from "../modules/media_engine/WebScreenShareAudioExperiment.tsx";
import WebStreamingOptimizationsExperiment2 from "../modules/media_engine/WebStreamingOptimizationsExperiment.tsx";
import VideoStabilizationExperimentDefault from "../modules/calls/VideoStabilizationExperiment.tsx";
import SurfaceDirectRendererExperiment from "../modules/video_calls/native/SurfaceDirectRendererExperiment.tsx";
import LinuxGpuDecodeExperiment from "../modules/media_engine/LinuxGpuDecodeExperiment.tsx";
import getMediaPerformanceClassDefault from "../modules/device/getMediaPerformanceClass.android.tsx";
import VoiceQuality from "VoiceQuality.tsx";
import SystemResourcesDefault from "SystemResources.tsx";
import SystemResponsivenessDefault from "SystemResponsiveness.tsx";
import getFrontierTuningConfigIfEligibleDefault from "../modules/go_live/utils/getFrontierTuningConfigIfEligible.tsx";
import ServerLadderExperiment2 from "../modules/media_engine/ServerLadderExperiment.tsx";
import AV1BitrateTuningExperiment from "../modules/media_engine/AV1BitrateTuningExperiment.tsx";
import NativeMuteManagerDefault from "../modules/calls/NativeMuteManager.native.tsx";
import sanitizeAudioDeviceHardwareIdDefault from "../modules/media_engine/sanitizeAudioDeviceHardwareId.tsx";
import QualtricsActionCreators from "../modules/qualtrics/QualtricsActionCreators.tsx";
import SurveyActionTypes from "../../discord_common/js/shared/shared-constants/SurveyActionTypes.tsx";
import VoiceDurationDefault from "VoiceDuration.tsx";
import SpatialAudioSessionStatsDefault from "../modules/spatial_audio/SpatialAudioSessionStats.tsx";
import AVError from "../modules/errors/av_errors/AVError.tsx";
import VideoQuality from "VideoQuality.tsx";
import VideoHealthManager from "VideoHealthManager.tsx";
import ThermalUtilsDefault from "../modules/device/ThermalUtils.native.tsx";
import BandwidthEstimationExperimentDefault from "../modules/media_engine/BandwidthEstimationExperiment.tsx";
import DaveMessageValidator from "../modules/rtc/DaveMessageValidator.tsx";
import AlertActionCreatorsDefault from "../actions/AlertActionCreators.tsx";
import E2eLatencyMeasurementExperiment2 from "../modules/media_engine/E2eLatencyMeasurementExperiment.tsx";
import asyncGeneratorStep from "../../_runtime/00005_asyncGeneratorStep.js";
import DeviceFrecencyStore from "../modules/media_engine/DeviceFrecencyStore.tsx";
import MediaEngineStatsStore from "../modules/media_engine/MediaEngineStatsStore.tsx";
import SecureFramesPersistedStore from "../modules/rtc/SecureFramesPersistedStore.tsx";
import AudioRouteStore from "../modules/voice_calls/AudioRouteStore.native.tsx";
import AuthenticationStore from "../stores/AuthenticationStore.tsx";
import ChannelStore from "../stores/ChannelStore.tsx";
import GuildStore from "../stores/GuildStore.tsx";
import MediaEngineStore from "../stores/MediaEngineStore.tsx";
import RTCConnectionStore from "../stores/RTCConnectionStore.tsx";
import RTCDebugStore from "../stores/RTCDebugStore.tsx";
import RTCRegionStore from "../stores/RTCRegionStore.tsx";
import UserStore from "../stores/UserStore.tsx";
import VoiceStateStore from "../stores/VoiceStateStore.tsx";
import TypedEventEmitter from "../../discord_common/js/shared/utils/TypedEventEmitter.tsx";

const RTCControlSocketDefault = RTCControlSocket;
const VoiceQualityDefault = VoiceQuality;

require = fn;
let closure_36 = async function _readAvx512EntropyHistogramSupported() {
  closure_1 = tmp5;
  closure_0 = tmp2;
  await getSystemAnalyticsInfo();
  closure_128_0 = value;
  if (closure_128_0 != null) {
    const cpu_features = closure_128_0.cpu_features;
    if (cpu_features != null) {
      const hasItem = cpu_features.includes(closure_129_0(closure_129_2[19]).CpuFeature.Avx512icl);
    }
  }
  return true === hasItem;
};
function getAvx512EntropyHistogramSupported() {
  if (closure_35 == null) {
    closure_35 = (function readAvx512EntropyHistogramSupported() {
      const self = this;
      const apply = closure_1_36.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    })();
  }
  return closure_35;
}
function castUserId(arg0) {
  return arg0;
}
function getEventHistoryString() {
  items = [];
  TimeUtils;
  for (const item10012 of closure_41) {
    let obj = {};
    let merged = Object.assign(item10012);
    obj.t = tmp2 - item10012.t;
    let arr = items.push(obj);
    continue;
  }
  return JSON.stringify(items);
}
const getSystemAnalyticsInfo = fn(5617).getSystemAnalyticsInfo;
let Constants = fn(1071);
({
  AnalyticEvents: closure_18,
  ChannelTypes: closure_19,
  RTCConnectionStates: closure_20,
  RTCConnectionQuality: closure_21,
  BoostedGuildTiers: closure_22,
} = Constants);
const StreamSettingsConstants = fn(5697);
({ ApplicationStreamFPS: closure_23, ApplicationStreamResolutions: closure_24 } = StreamSettingsConstants);
let closure_25 = fn(5698).BROWSER_SUPPORTS_UNIFIED_PLAN;
Constants = fn(5602);
({
  Features: closure_26,
  MediaEngineContextTypes: closure_27,
  ConnectionStates: closure_28,
  Codecs: closure_29,
  MediaTypes: closure_30,
  SpeakingFlags: closure_31,
  DISABLED_DEVICE_ID: closure_32,
  VideoEncoderLatencyProfile: items,
} = Constants);
let str = "ws:";
if (obj.test("https:")) {
  str = "wss:";
}
let closure_35 = null;
const constants = {
  CONNECTION_CREATE: 0,
  [0]: "CONNECTION_CREATE",
  CONNECTION_DESTROY: 1,
  [1]: "CONNECTION_DESTROY",
  CONNECT: 2,
  [2]: "CONNECT",
  MLS_FAILURE: 3,
  [3]: "MLS_FAILURE",
  MESSAGE_RECEIVE: 4,
  [4]: "MESSAGE_RECEIVE",
  MESSAGE_SEND: 5,
  [5]: "MESSAGE_SEND",
  SET_ENDPOINT: 6,
  [6]: "SET_ENDPOINT",
  RECONNECT: 7,
  [7]: "RECONNECT",
  SET_STATE: 8,
  [8]: "SET_STATE",
  SET_NEXT_CHANNEL_ID: 9,
  [9]: "SET_NEXT_CHANNEL_ID",
  MLS_INIT: 10,
  [10]: "MLS_INIT",
  SECURE_FRAMES_INIT: 11,
  [11]: "SECURE_FRAMES_INIT",
  DOWNGRADE_REFUSED: 12,
  [12]: "DOWNGRADE_REFUSED",
};
let c40 = 0;
let closure_41 = [];
let joinVoiceId = null;
class RTCConnection extends tmp5 {
  constructor(arg0) {
    ({ userId, sessionId, guildId, channelId, context } = global);
    if (context === undefined) {
      tmp8 = MediaEngineContextTypes;
      context = MediaEngineContextTypes.DEFAULT;
    }
    ({ streamServerId, createdTime } = global);
    closure_0 = undefined;
    ({ streamChannelId, parentMediaSessionId, joinVoiceId } = global);
    obj = new RTCConnection(tmp7, tmp6, tmp5, tmp4, tmp3, tmp2, tmp, sessionId, channelId, guildId, streamServerId);
    closure_0 = obj;
    closure_129_0 = obj;
    obj._spatialAudioSessionStats = null;
    obj._videoEncoderLatencyProfile = closure_33.DEFAULT;
    obj._isStageChannel = null;
    map = new Map();
    obj._secureFramesRosterMap = map;
    obj.reconnecting = false;
    obj._nextFailureId = 0;
    obj._mlsFailures = [];
    map1 = new Map();
    obj._secureFramesTransitionStates = map1;
    obj._secureFramesMaxConcurrentTransitions = 0;
    obj._secureFramesTransitionPrepareCount = 0;
    obj._secureFramesTransitionExecuteCount = 0;
    tmp11 = closure_1;
    tmp12 = closure_2;
    tmp13 = new closure_1(closure_2[23])();
    obj._daveKeyHolderRoster = tmp13;
    tmp14 = new closure_1(closure_2[24])();
    obj._daveKeyHolderLingerTracker = tmp14;
    obj._davePassthroughInit = false;
    obj._daveRecipientsActive = false;
    obj._consecutiveMLSInvalidMessages = 0;
    obj._numNoiseCancellationChanges = 0;
    obj.reconnect = function reconnect() {
      obj.recordEvent({ c: constants.RECONNECT });
      const _socket = obj._socket;
      if (null != _socket) {
        if (obj._hasEverConnected) {
          obj._connectStartTime = TimeUtils.now();
        }
        if (!obj._connecting) {
          const result = obj._trackVoiceConnectionConnecting();
          obj._connecting = true;
          obj._encountered_socket_failure = false;
          obj._voiceConnectionSuccessTracked = false;
        }
        obj._connectCount = obj._connectCount + 1;
        obj.reconnecting = true;
        _socket.close();
        _socket.connect();
      }
      const obj2 = { c: constants.RECONNECT };
    };
    obj._handleDaveVoiceStatesChange = function _handleDaveVoiceStatesChange() {
      if (obj._daveRecipientsActive) {
        const _daveRecipientTracker = obj._daveRecipientTracker;
        const result = _daveRecipientTracker.voiceStateUsersChanged(obj._getDaveVoiceStateUserIds());
        if (obj._measuresDaveKeyHolderDisplay()) {
          const _daveKeyHolderLingerTracker = obj._daveKeyHolderLingerTracker;
          items = [obj.userId];
          const _Object = Object;
          const keys = Object.keys(VoiceStateStore.getVoiceStatesForChannel(obj.channelId));
          HermesBuiltin.arraySpread(keys.map(castUserId), 1);
          const result1 = _daveKeyHolderLingerTracker.voiceStateUsersChanged(items);
        }
      }
    };
    obj._alertMLSFailureDebouced = closure_1(closure_2[82])(obj._alertMLSFailure, 100);
    obj._handleNetworkOnline = function _handleNetworkOnline() {
      obj.expeditedHeartbeat(5000, "network detected online.");
    };
    obj._handleNetworkOffline = function _handleNetworkOffline() {
      obj.expeditedHeartbeat(15000, "network detected offline.", false);
    };
    obj._handleNoRoute = function _handleNoRoute() {
      const _socket = obj._socket;
      if (_socket != null) {
        _socket.noRoute();
      }
    };
    obj._handlePowerResume = function _handlePowerResume() {
      obj.expeditedHeartbeat(5000, "power monitor resumed");
    };
    obj._handleVoiceQualityPeriodicsStats = function _handleVoiceQualityPeriodicsStats() {
      if (null != obj._voiceQuality) {
        const _voiceQuality = obj._voiceQuality;
        const periodicStats = _voiceQuality.getPeriodicStats();
        if (obj.shouldReportPeriodicStats(periodicStats)) {
          const iter = periodicStats[Symbol.iterator]();
          const nextResult = iter.next();
          while (iter !== undefined) {
            let obj2 = AnalyticsUtilsDefault;
            let obj4 = {};
            let merged = Object.assign(obj._getAnalyticsProperties());
            obj4.media_session_id = obj.getMediaSessionId();
            obj4.sender_user_id = nextResult.userId;
            obj4.hostname = obj.hostname;
            ({
              silent: obj3.frame_op_silent,
              normal: obj3.frame_op_normal,
              merged: obj3.frame_op_merged,
              expanded: obj3.frame_op_expanded,
              accelerated: obj3.frame_op_accelerated,
              preemptiveExpanded: obj3.frame_op_preemptive_expanded,
              cng: obj3.frame_op_cng,
              accelerateRate: obj3.accelerate_rate,
              expandRate: obj3.expand_rate,
              preemptiveExpandRate: obj3.preemptive_expand_rate,
              speechExpandRate: obj3.speech_expand_rate,
              durationMs: obj3.duration_ms,
            } = nextResult);
            obj4.sequence_id = obj._voiceQualityPeriodicStatsSequenceId;
            let tmp13 = flatRestDefault;
            let merged1 = Object.assign(
              tmp13(obj.getAudioDeviceStates(), [
                "input_device",
                "input_device_hardware_id",
                "output_device",
                "output_device_hardware_id",
              ]),
            );
            let _Math = Math;
            obj4.ping_average = Math.round(obj.getAveragePing());
            ({ _pingBadCount: obj3.ping_bad_count, parentMediaSessionId: obj3.parent_media_session_id } = obj);
            let trackResult = obj2.track(constants.VOICE_QUALITY_PERIODIC_STATS, obj4);
            continue;
          }
        }
        obj._voiceQualityPeriodicStatsSequenceId = obj._voiceQualityPeriodicStatsSequenceId + 1;
      }
    };
    obj.getAudioDeviceStates = function getAudioDeviceStates() {
      const inputDevices = MediaEngineStore.getInputDevices();
      const tmp2 = inputDevices[MediaEngineStore.getInputDeviceId(MediaEngineStore)];
      const outputDevices = MediaEngineStore.getOutputDevices();
      const tmp4 = outputDevices[MediaEngineStore.getOutputDeviceId(MediaEngineStore)];
      let name;
      if (tmp2 != null) {
        name = tmp2.name;
      }
      const obj2 = {
        input_device: name,
        input_device_hardware_id: null,
        input_device_count: null,
        output_device: null,
        output_device_hardware_id: null,
        output_device_count: null,
      };
      let hardwareId;
      if (tmp2 != null) {
        hardwareId = tmp2.hardwareId;
      }
      obj2.input_device_hardware_id = sanitizeAudioDeviceHardwareIdDefault(hardwareId);
      obj2.input_device_count = Object.keys(MediaEngineStore.getInputDevices()).length;
      let name1;
      if (tmp4 != null) {
        name1 = tmp4.name;
      }
      obj2.output_device = name1;
      let hardwareId1;
      if (tmp4 != null) {
        hardwareId1 = tmp4.hardwareId;
      }
      obj2.output_device_hardware_id = sanitizeAudioDeviceHardwareIdDefault(hardwareId1);
      obj2.output_device_count = Object.keys(MediaEngineStore.getOutputDevices()).length;
      return obj2;
    };
    obj.getVideoDeviceStates = function getVideoDeviceStates() {
      obj = {
        camera_device: obj.getVideoDeviceName(),
        camera_device_count: Object.keys(MediaEngineStore.getVideoDevices()).length,
      };
      return obj;
    };
    obj._trackVoiceConnectionConnecting = function _trackVoiceConnectionConnecting() {
      const channel = ChannelStore.getChannel(obj.channelId);
      let type;
      if (channel != null) {
        type = channel.type;
      }
      const obj4 = {};
      const merged = Object.assign(obj.getAudioDeviceStates());
      const merged1 = Object.assign(obj.getVideoDeviceStates());
      ({ guildId: obj3.guild_id, channelId: obj3.channel_id } = obj);
      obj4.rtc_connection_id = obj.getRTCConnectionId();
      ({ hostname: obj3.hostname, _connectCount: obj3.connect_count, context: obj3.context } = obj);
      obj4.channel_type = type;
      obj4.participant_type = obj.getVoiceParticipantType();
      obj4.is_muted = MediaEngineStore.isMute();
      ({ joinVoiceId: obj3.join_voice_id, _connectionSerial: obj3.connection_serial } = obj);
      AnalyticsUtilsDefault.track(constants.VOICE_CONNECTION_CONNECTING, obj4);
    };
    obj.incomingVideoEnabledChanged = function incomingVideoEnabledChanged(incomingVideoEnabled) {
      const _goLiveQualityManager = obj._goLiveQualityManager;
      if (_goLiveQualityManager != null) {
        const result = _goLiveQualityManager.onIncomingVideoEnabled(incomingVideoEnabled);
      }
      const _videoQuality = obj._videoQuality;
      if (_videoQuality != null) {
        const result1 = _videoQuality.setOcclusionIncomingVideoEnabled(incomingVideoEnabled);
      }
    };
    obj.windowVisibilityChanged = function windowVisibilityChanged(arg0) {
      const _videoQuality = obj._videoQuality;
      if (_videoQuality != null) {
        const result = _videoQuality.setWindowOcclusionState(!arg0);
      }
    };
    obj.context = context;
    obj1 = { c: closure_39.CONNECTION_CREATE };
    recordEventResult = obj.recordEvent(obj1);
    obj3 = closure_12;
    asyncResources = closure_12.fetchAsyncResources();
    obj._fetchAsyncResourcesPromise = asyncResources.catch((error) => {
      SentryUtilsDefault.captureException(error);
    });
    obj.userId = userId;
    obj.sessionId = sessionId;
    obj.guildId = guildId;
    obj._channelId = channelId;
    items = [];
    items[0] = channelId;
    set = new Set(items);
    obj.channelIds = set;
    _latchIsStageChannelResult = obj._latchIsStageChannel();
    obj.streamServerId = streamServerId;
    obj.streamChannelId = streamChannelId;
    obj.parentMediaSessionId = parentMediaSessionId;
    obj.joinVoiceId = joinVoiceId;
    tmp18 = +closure_40;
    closure_40 = tmp18 + 1;
    obj._connectionSerial = tmp18;
    tmp19 = closure_1(closure_2[26]);
    tmp191 = new tmp19("RTCConnection(" + obj.trueServerId + ", " + obj.context + ")");
    obj.logger = tmp191;
    logger = obj.logger;
    enableNativeLoggerResult = logger.enableNativeLogger(true);
    obj._endpoint = null;
    obj.hostname = null;
    obj.port = null;
    obj.token = null;
    obj.protocol = null;
    obj.voiceVersion = null;
    obj.rtcWorkerVersion = null;
    if (createdTime == null) {
      tmp22 = closure_0;
      obj4 = closure_0(tmp12[21]);
      createdTime = obj4.now();
    }
    obj._createdTime = createdTime;
    tmp23 = new tmp11(tmp12[27])(obj._createdTime);
    obj._daveJoinTimer = tmp23;
    tmp24 = new tmp11(tmp12[28])();
    obj._daveRecipientTracker = tmp24;
    addChangeListenerResult = closure_17.addChangeListener(obj._handleDaveVoiceStatesChange);
    obj.state = RTCConnectionStates.AWAITING_ENDPOINT;
    tmp26 = closure_0;
    stateHistory = new closure_0(tmp12[29]).StateHistory(obj.state, obj._createdTime);
    obj.stateHistory = stateHistory;
    obj._socket = null;
    tmp28 = new tmp11(tmp12[20])(1000, 10000);
    obj._backoff = tmp28;
    tmp29 = new tmp11(tmp12[20])(1000, 10000);
    obj._mlsFailureReconnectBackoff = tmp29;
    obj._destroyed = false;
    obj._pings = [];
    obj._pingBadCount = 0;
    obj._pingTimeouts = [];
    obj._mediaSessionId = null;
    obj._voiceQuality = null;
    obj._voiceQualityPeriodicStatsInterval = null;
    obj._voiceQualityPeriodicStatsSequenceId = 0;
    obj._systemResponsiveness = null;
    obj._noiseCancellationError = 0;
    obj._voiceDuration = null;
    obj._videoQuality = null;
    obj._videoHealthManager = null;
    obj._sentVideo = false;
    obj._videoEncoderFallbackSuppressed = false;
    obj._videoDecoderFallbackSuppressed = false;
    obj._outboundLossRate = null;
    obj._connectStartTime = 0;
    obj._connectCompletedTime = 0;
    obj5 = closure_0(tmp12[30]);
    obj._rtcConnectionId = obj5.v4();
    obj._connectCount = 0;
    obj._hasEverConnected = false;
    obj._connecting = false;
    obj._voiceConnectionSuccessTracked = false;
    obj._hasCodecs = false;
    obj._mediaEngineConnectDuration = 0;
    obj._selectProtocolSentAt = null;
    obj._selectProtocolAckAt = null;
    obj._encountered_socket_failure = false;
    obj._inputDetected = false;
    obj._inputCurrentlyDetected = false;
    obj._selectedExperiments = [];
    obj._secureFramesState = null;
    items1 = [];
    items1[0] = userId;
    set1 = new Set(items1);
    obj._userIds = set1;
    _secureFramesRosterMap = obj._secureFramesRosterMap;
    clearResult = _secureFramesRosterMap.clear();
    obj._mlsFailures = [];
    obj._consecutiveMLSInvalidMessages = 0;
    obj._nextFailureId = 0;
    obj._mediaEngineConnectionId = null;
    obj._readyData = null;
    obj._sfuEndpoint = null;
    obj._sfuEndpointBeforeLoss = null;
    obj._sfuFragmentStartTime = 0;
    obj._sfuFragmentPrecedingGapMs = 0;
    obj._sfuEndpointLossAt = null;
    obj._sfuFragmentStatsAtLoss = null;
    obj._sfuSpatialNativeStatsAtLoss = null;
    obj._sfuVideoEventsAtLoss = null;
    obj._sfuVoiceEventsAtLoss = null;
    obj._sfuBatteryAtLoss = null;
    obj._fastUdpReconnectsAtFragmentStart = 0;
    obj._numSfuMigrations = 0;
    obj._earlierFragmentVideoQualities = [];
    obj.reconnecting = false;
    obj._lastSentSpeakingStatus = 0;
    obj._lastSentSSRC = undefined;
    tmp32 = Features;
    tmp33 = obj3.supports(Features.FIRST_FRAME_CALLBACK) && obj3.supports(tmp32.REMOTE_USER_MULTI_STREAM);
    if (MediaEngineContextTypes.DEFAULT === context) {
      tmp35 = closure_10;
      channel = closure_10.getChannel(obj.channelId);
      type = undefined;
      if (channel != null) {
        type = channel.type;
      }
      tmp38 = ChannelTypes;
      tmp39 = new.target;
      tmp40 = new.target;
      tmp41 = userId;
      tmp42 = tmp33;
      tmp43 = new tmp11(tmp12[31])(userId, type === ChannelTypes.GUILD_STAGE_VOICE, tmp33);
      tmp44 = tmp43;
      obj._localMediaSinkWantsManager = tmp43;
      _localMediaSinkWantsManager = obj._localMediaSinkWantsManager;
      onResult = _localMediaSinkWantsManager.on(
        tmp26(tmp12[31]).RTCMediaSinkWantsManagerEvent.Update,
        (localVideoSinkWants) => {
          let tmp2 = obj.state === constants3.RTC_CONNECTED;
          if (tmp2) {
            tmp2 = null != obj._socket;
          }
          if (tmp2) {
            const logger = obj.logger;
            const _JSON = JSON;
            const _HermesInternal = HermesInternal;
            logger.info("Media sink wants: " + JSON.stringify(localVideoSinkWants));
            const _socket = obj._socket;
            _socket.mediaSinkWants(localVideoSinkWants);
            const _connection = obj._connection;
            if (_connection != null) {
              const result = _connection.setLocalVideoSinkWants(localVideoSinkWants);
            }
          }
        },
      );
      _localMediaSinkWantsManager2 = obj._localMediaSinkWantsManager;
      onResult1 = _localMediaSinkWantsManager2.on(
        tmp26(tmp12[31]).RTCMediaSinkWantsManagerEvent.UserSSRCUpdate,
        (arg0, arg1, arg2) => {
          const _connection = obj._connection;
          if (_connection != null) {
            const user = _connection.createUser(arg0, arg1, arg2);
          }
        },
      );
    } else if (tmp34.STREAM === context) {
      tmp53 = new.target;
      tmp54 = new.target;
      tmp55 = new tmp11(tmp12[32])();
      tmp56 = tmp55;
      obj._goLiveQualityManager = tmp55;
      _goLiveQualityManager = obj._goLiveQualityManager;
      onResult2 = _goLiveQualityManager.on(
        tmp26(tmp12[32]).GoLiveQualityManagerEvent.RequestedSSRCsUpdate,
        (arg0, arg1, arg2) => {
          const _connection = obj._connection;
          if (_connection != null) {
            const user = _connection.createUser(arg0, arg1, arg2);
          }
        },
      );
      _goLiveQualityManager2 = obj._goLiveQualityManager;
      onResult3 = _goLiveQualityManager2.on(
        tmp26(tmp12[32]).GoLiveQualityManagerEvent.RequestedStreamsUpdate,
        (localVideoSinkWants) => {
          let tmp2 = obj.state === constants3.RTC_CONNECTED;
          if (tmp2) {
            tmp2 = null != obj._socket;
          }
          if (tmp2) {
            const logger = obj.logger;
            const _JSON = JSON;
            const _HermesInternal = HermesInternal;
            logger.info("Go Live Media sink wants: " + JSON.stringify(localVideoSinkWants));
            const _socket = obj._socket;
            _socket.mediaSinkWants(localVideoSinkWants);
            const _connection = obj._connection;
            if (_connection != null) {
              const result = _connection.setLocalVideoSinkWants(localVideoSinkWants);
            }
          }
        },
      );
    }
    obj._remoteVideoSinkWants = tmp26(tmp12[31]).DEFAULT_WANTS_FULL;
    WindowVisibilityVideoManager = tmp26(tmp12[33]).WindowVisibilityVideoManager;
    onResult4 = WindowVisibilityVideoManager.on(
      tmp26(tmp12[33]).WindowVisibilityEvent.IncomingVideoEnabledChanged,
      obj.incomingVideoEnabledChanged,
    );
    WindowVisibilityVideoManager2 = tmp26(tmp12[33]).WindowVisibilityVideoManager;
    onResult5 = WindowVisibilityVideoManager2.on(
      tmp26(tmp12[33]).WindowVisibilityEvent.WindowVisibilityChanged,
      obj.windowVisibilityChanged,
    );
    if (closure_14.shouldRecordNextConnection()) {
      obj._recordingEnabled = true;
      tmp49 = tmp11(tmp12[34])(false);
    } else {
      obj._recordingEnabled = false;
    }
    tmp11Result = tmp11(tmp12[35]);
    addOnlineCallbackResult = tmp11Result.addOnlineCallback(obj._handleNetworkOnline);
    tmp11Result1 = tmp11(tmp12[35]);
    addOfflineCallbackResult = tmp11Result1.addOfflineCallback(obj._handleNetworkOffline);
    tmp26Result = tmp26(tmp12[36]);
    if (tmp26Result.isDesktop()) {
      powerMonitor = tmp11(tmp12[37]).powerMonitor;
      str = "resume";
      obj.powerMonitorListener = powerMonitor.on("resume", obj._handlePowerResume);
    }
    obj._supportedBandwidthEstimationExperiments = [];
    obj._bandwidthEstimationExperiment = null;
    mediaEngine = obj3.getMediaEngine();
    supportedBandwidthEstimationExperiments = mediaEngine.getSupportedBandwidthEstimationExperiments(
      (_supportedBandwidthEstimationExperiments) => {
        obj._supportedBandwidthEstimationExperiments = _supportedBandwidthEstimationExperiments;
      },
    );
    return obj;
  }
}
const prototype = RTCConnection.prototype;
prototype["recordEvent"] = function recordEvent(arg0) {
  let length;
  const obj = {};
  const merged = Object.assign(arg0);
  obj.t = TimeUtils.now();
  obj.n = this._connectionSerial;
  closure_41.push(obj);
  if (closure_41.length > 50) {
    do {
      let arr2 = closure_41.shift();
      length = closure_41.length;
    } while (length > 50);
  }
};
Object.defineProperty(prototype, "quality", {
  get: function quality() {
    const self = this;
    const lastPing = this.getLastPing();
    if (this.state === constants3.RTC_CONNECTED) {
      if (undefined !== lastPing) {
        if (lastPing <= 500) {
          if (lastPing > 250) {
            let UNKNOWN = constants4.AVERAGE;
          } else {
            UNKNOWN = constants4.FINE;
          }
        }
        UNKNOWN = constants4.BAD;
      }
      return UNKNOWN;
    }
    UNKNOWN = constants4.UNKNOWN;
  },
  set: undefined,
});
Object.defineProperty(prototype, "endpoint", {
  get: function endpoint() {
    return this._endpoint;
  },
  set: undefined,
});
Object.defineProperty(prototype, "endpoint", {
  get: undefined,
  set: function endpoint(arg0) {
    const self = this;
    this.recordEvent({ c: constants11.SET_ENDPOINT, e: null != arg0 });
    if (null == arg0) {
      self._endpoint = null;
      self.hostname = null;
    } else {
      const _HermesInternal2 = HermesInternal;
      let combined = "" + str + "//" + arg0;
      let toURLSafeResult = URLUtilsDefault.toURLSafe(combined);
      if (toURLSafeResult == null) {
        toURLSafeResult = {};
      }
      ({ hostname, port } = toURLSafeResult);
      let num = NaN;
      if (null != port) {
        const _parseInt = parseInt;
        num = parseInt(port);
      }
      let tmp2 = null == hostname;
      if (!tmp2) {
        let tmp3 = 80 !== num;
        if (tmp3) {
          tmp3 = 443 !== num;
        }
        tmp2 = tmp3;
      }
      if (!tmp2) {
        const _HermesInternal = HermesInternal;
        combined = "" + tmp5 + "//" + hostname;
      }
      self._endpoint = `${tmp4}/`;
      self.hostname = hostname;
      tmp5 = str;
    }
    const obj = { c: constants11.SET_ENDPOINT, e: null != arg0 };
  },
});
prototype["connect"] = function connect(endpoint, token) {
  const self = this;
  if (this._destroyed) {
    const _Error = Error;
    const error = new Error("RTCConnection.connect(...): Attempting to connect on destroyed instance.");
    throw error;
  } else {
    const obj = { c: constants11.CONNECT, e: null != endpoint, h: null != token };
    self.recordEvent(obj);
    self._cancelReconnect();
    endpoint = self.endpoint;
    self.endpoint = endpoint;
    self.token = token;
    if (!tmp7) {
      self._cleanupSocket();
      self._mediaSessionId = null;
      if (null != endpoint) {
        self._rtcConnectionId = v1.v4();
        const obj4 = { type: "RTC_CONNECTION_UPDATE_ID", connection: self };
        DispatcherDefault.dispatch(obj4);
      }
    }
    if (null != self.endpoint) {
      if (null != self._socket) {
        self._cleanupSocket();
      }
      if (null != self._nextChannelId) {
        self._channelId = self._nextChannelId;
        self._nextChannelId = undefined;
        self._isStageChannel = null;
        self._latchIsStageChannel();
      }
      const obj5 = new RTCControlSocketDefault(self.endpoint, self.context);
      self._socket = obj5;
      const _handleConnecting = self._handleConnecting;
      obj5.on(RTCControlSocket.SocketEvent.Connecting, _handleConnecting.bind(self, obj5));
      const _handleConnect = self._handleConnect;
      obj5.on(RTCControlSocket.SocketEvent.Connect, _handleConnect.bind(self, obj5));
      const _handleDisconnect = self._handleDisconnect;
      obj5.on(RTCControlSocket.SocketEvent.Disconnect, _handleDisconnect.bind(self, obj5));
      const _handleResuming = self._handleResuming;
      obj5.on(RTCControlSocket.SocketEvent.Resuming, _handleResuming.bind(self, obj5));
      const _handleReady = self._handleReady;
      obj5.on(RTCControlSocket.SocketEvent.Ready, _handleReady.bind(self, obj5));
      const _handleSelectProtocolAck = self._handleSelectProtocolAck;
      obj5.on(RTCControlSocket.SocketEvent.SelectProtocolAck, _handleSelectProtocolAck.bind(self));
      const _handleSfuUpdate = self._handleSfuUpdate;
      obj5.on(RTCControlSocket.SocketEvent.SfuUpdate, _handleSfuUpdate.bind(self, obj5));
      const _handleSpeaking = self._handleSpeaking;
      obj5.on(RTCControlSocket.SocketEvent.Speaking, _handleSpeaking.bind(self, obj5));
      const _handleVideo = self._handleVideo;
      obj5.on(RTCControlSocket.SocketEvent.Video, _handleVideo.bind(self, obj5));
      const _handleControlPing = self._handleControlPing;
      obj5.on(RTCControlSocket.SocketEvent.Ping, _handleControlPing.bind(self));
      const _handleClientDisconnect = self._handleClientDisconnect;
      obj5.on(RTCControlSocket.SocketEvent.ClientDisconnect, _handleClientDisconnect.bind(self));
      const _handleClientConnect = self._handleClientConnect;
      obj5.on(RTCControlSocket.SocketEvent.ClientConnect, _handleClientConnect.bind(self));
      const _handleCodecs = self._handleCodecs;
      obj5.on(RTCControlSocket.SocketEvent.Codecs, _handleCodecs.bind(self));
      const _handleMediaSessionId = self._handleMediaSessionId;
      obj5.on(RTCControlSocket.SocketEvent.MediaSessionId, _handleMediaSessionId.bind(self));
      const _handleMediaSinkWants = self._handleMediaSinkWants;
      obj5.on(RTCControlSocket.SocketEvent.MediaSinkWants, _handleMediaSinkWants.bind(self));
      const _handleCodeVersion = self._handleCodeVersion;
      obj5.on(RTCControlSocket.SocketEvent.VoiceBackendVersion, _handleCodeVersion.bind(self));
      const _handleKeyframeInterval = self._handleKeyframeInterval;
      obj5.on(RTCControlSocket.SocketEvent.KeyframeInterval, _handleKeyframeInterval.bind(self));
      const handleFlags = self.handleFlags;
      obj5.on(RTCControlSocket.SocketEvent.Flags, handleFlags.bind(self));
      const handlePlatform = self.handlePlatform;
      obj5.on(RTCControlSocket.SocketEvent.Platform, handlePlatform.bind(self));
      const _handleBandwidthEstimationExperiment = self._handleBandwidthEstimationExperiment;
      obj5.on(
        RTCControlSocket.SocketEvent.BandwidthEstimationExperiment,
        _handleBandwidthEstimationExperiment.bind(self),
      );
      const _handleSecureFramesInit = self._handleSecureFramesInit;
      obj5.on(RTCControlSocket.SocketEvent.SecureFramesInit, _handleSecureFramesInit.bind(self));
      const _handleSecureFramesPrepareTransition = self._handleSecureFramesPrepareTransition;
      obj5.on(
        RTCControlSocket.SocketEvent.SecureFramesPrepareTransition,
        _handleSecureFramesPrepareTransition.bind(self),
      );
      const _handleSecureFramesPrepareEpoch = self._handleSecureFramesPrepareEpoch;
      obj5.on(RTCControlSocket.SocketEvent.SecureFramesPrepareEpoch, _handleSecureFramesPrepareEpoch.bind(self));
      const _handleSecureFramesExecuteTransition = self._handleSecureFramesExecuteTransition;
      obj5.on(
        RTCControlSocket.SocketEvent.SecureFramesExecuteTransition,
        _handleSecureFramesExecuteTransition.bind(self),
      );
      const _handleMLSExternalSenderPackage = self._handleMLSExternalSenderPackage;
      obj5.on(RTCControlSocket.SocketEvent.MLSExternalSenderPackage, _handleMLSExternalSenderPackage.bind(self));
      const _handleMLSProposals = self._handleMLSProposals;
      obj5.on(RTCControlSocket.SocketEvent.MLSProposals, _handleMLSProposals.bind(self, obj5));
      const _handleMLSPrepareCommitTransition = self._handleMLSPrepareCommitTransition;
      obj5.on(RTCControlSocket.SocketEvent.MLSPrepareCommitTransition, _handleMLSPrepareCommitTransition.bind(self));
      const _handleMLSWelcome = self._handleMLSWelcome;
      obj5.on(RTCControlSocket.SocketEvent.MLSWelcome, _handleMLSWelcome.bind(self));
      const _handlWebTransportAck = self._handlWebTransportAck;
      obj5.on(RTCControlSocket.SocketEvent.WebTransportAck, _handlWebTransportAck.bind(self));
      const _recordMessageEvent = self._recordMessageEvent;
      obj5.on(RTCControlSocket.SocketEvent.ReceiveMessage, _recordMessageEvent.bind(self, constants11.MESSAGE_RECEIVE));
      const _recordMessageEvent2 = self._recordMessageEvent;
      obj5.on(RTCControlSocket.SocketEvent.SendMessage, _recordMessageEvent2.bind(self, constants11.MESSAGE_SEND));
      self._connectStartTime = TimeUtils.now();
      self._connectCount = self._connectCount + 1;
      self._connecting = true;
      self._voiceConnectionSuccessTracked = false;
      if (self._socket === obj5) {
        const result = self._trackVoiceConnectionConnecting();
        self._encountered_socket_failure = false;
        obj5.connect();
      }
    } else {
      self.setState(constants3.AWAITING_ENDPOINT);
    }
    tmp7 = endpoint === self.endpoint && self.token === token;
  }
};
prototype["_recordMessageEvent"] = function _recordMessageEvent(c, o) {
  this.recordEvent({ c, o });
};
prototype["_scheduleReconnect"] = function _scheduleReconnect() {
  const _mlsFailureReconnectBackoff = this._mlsFailureReconnectBackoff;
  _mlsFailureReconnectBackoff.cancel();
  const _backoff = this._backoff;
  return _backoff.fail(this.reconnect);
};
prototype["_scheduleMLSFailureReconnect"] = function _scheduleMLSFailureReconnect() {
  const _backoff = this._backoff;
  _backoff.cancel();
  const _mlsFailureReconnectBackoff = this._mlsFailureReconnectBackoff;
  return _mlsFailureReconnectBackoff.fail(this.reconnect);
};
prototype["_cancelReconnect"] = function _cancelReconnect() {
  const _backoff = this._backoff;
  _backoff.cancel();
  const _mlsFailureReconnectBackoff = this._mlsFailureReconnectBackoff;
  _mlsFailureReconnectBackoff.cancel();
};
prototype["destroy"] = function destroy() {
  const self = this;
  const logger = this.logger;
  logger.info("Destroy RTCConnection");
  VoiceStateStore.removeChangeListener(this._handleDaveVoiceStatesChange);
  NetworkUtilsDefault.removeOnlineCallback(this._handleNetworkOnline);
  const result = NetworkUtilsDefault.removeOfflineCallback(this._handleNetworkOffline);
  if (obj3.isDesktop()) {
    const powerMonitorListener = self.powerMonitorListener;
    if (powerMonitorListener != null) {
      powerMonitorListener();
    }
  }
  self.recordEvent({ c: constants11.CONNECTION_DESTROY });
  const WindowVisibilityVideoManager = WindowVisibilityVideoManager3.WindowVisibilityVideoManager;
  WindowVisibilityVideoManager.off(
    WindowVisibilityVideoManager3.WindowVisibilityEvent.IncomingVideoEnabledChanged,
    self.incomingVideoEnabledChanged,
  );
  const WindowVisibilityVideoManager2 = WindowVisibilityVideoManager3.WindowVisibilityVideoManager;
  WindowVisibilityVideoManager2.off(
    WindowVisibilityVideoManager3.WindowVisibilityEvent.WindowVisibilityChanged,
    self.windowVisibilityChanged,
  );
  self._cancelReconnect();
  self._cleanupSocket();
  const _voiceQuality = self._voiceQuality;
  if (_voiceQuality != null) {
    _voiceQuality.stop();
  }
  const _voiceQuality2 = self._voiceQuality;
  if (_voiceQuality2 != null) {
    _voiceQuality2.removeAllListeners();
  }
  self._voiceQuality = null;
  clearInterval(self._voiceQualityPeriodicStatsInterval);
  self._voiceQualityPeriodicStatsInterval = null;
  self._voiceQualityPeriodicStatsSequenceId = 0;
  const _systemResponsiveness = self._systemResponsiveness;
  if (_systemResponsiveness != null) {
    _systemResponsiveness.stop();
  }
  self._systemResponsiveness = null;
  self._noiseCancellationError = 0;
  const _voiceDuration = self._voiceDuration;
  if (_voiceDuration != null) {
    _voiceDuration.stop();
  }
  self._voiceDuration = null;
  const _spatialAudioSessionStats = self._spatialAudioSessionStats;
  if (_spatialAudioSessionStats != null) {
    _spatialAudioSessionStats.stop();
  }
  self._spatialAudioSessionStats = null;
  const _videoQuality = self._videoQuality;
  if (_videoQuality != null) {
    _videoQuality.stop();
  }
  self._videoQuality = null;
  self._videoHealthManager = null;
  self._secureFramesState = null;
  const _localMediaSinkWantsManager = self._localMediaSinkWantsManager;
  if (_localMediaSinkWantsManager != null) {
    _localMediaSinkWantsManager.reset();
  }
  if (null != self._connection) {
    const _connection = self._connection;
    self._connection = null;
    _connection.destroy();
  }
  self.removeAllListeners();
  self._destroyed = true;
  obj3 = PlatformUtils;
  const obj4 = { c: constants11.CONNECTION_DESTROY };
};
prototype["shouldSendSpeaking"] = function shouldSendSpeaking(_lastSentSpeakingStatus, _lastSentSSRC) {
  if (obj.isWeb()) {
    return true;
  } else {
    const self = this;
    const tmpResult = FlagUtils;
    const hasFlagResult = FlagUtils.hasFlag(_lastSentSpeakingStatus, constants9.PRIORITY);
    let tmp7 =
      this._lastSentSSRC !== _lastSentSSRC ||
      hasFlagResult !== FlagUtils.hasFlag(this._lastSentSpeakingStatus, constants9.PRIORITY);
    if (tmp7) {
      let tmp8 = undefined !== self._lastSentSSRC || _lastSentSpeakingStatus !== constants9.NONE;
      if (tmp8) {
        let flag = self._lastSentSSRC === _lastSentSSRC || _lastSentSpeakingStatus !== constants9.NONE;
        if (flag) {
          self._lastSentSpeakingStatus = _lastSentSpeakingStatus;
          self._lastSentSSRC = _lastSentSSRC;
          flag = true;
        }
        tmp8 = flag;
      }
      tmp7 = tmp8;
    }
    return tmp7;
  }
  obj = PlatformUtils;
};
prototype["sendSpeaking"] = function sendSpeaking(_lastSentSpeakingStatus, _lastSentSSRC) {
  const self = this;
  const _socket = this._socket;
  if (null != _socket) {
    if (self.shouldSendSpeaking(_lastSentSpeakingStatus, _lastSentSSRC)) {
      _socket.speaking(_lastSentSpeakingStatus, MediaEngineStore.getPacketDelay(self.context), _lastSentSSRC);
    }
  }
};
prototype["sendVideo"] = function sendVideo(arg0, arg1, arg2, arg3) {
  const self = this;
  const _socket = this._socket;
  if (null != _socket) {
    if (0 !== arg1) {
      self._sentVideo = true;
    }
    if (self._sentVideo) {
      _socket.video(arg0, arg1, arg2, arg3);
    }
  }
};
prototype["getPings"] = function getPings() {
  return this._pings;
};
prototype["getAveragePing"] = function getAveragePing() {
  const _pings = this._pings;
  const substr = _pings.slice(0, Math.min(this._pings.length, 20));
  let num = 0;
  if (0 !== substr.length) {
    num = 0;
    if (null != this._socket) {
      num = substr.reduce((acc, value) => acc + value.value, 0) / substr.length;
    }
  }
  return num;
};
prototype["getLastPing"] = function getLastPing() {
  value = undefined;
  if (this._pings[this._pings.length - 1] != null) {
    value = iter.value;
  }
  return value;
};
prototype["getOutboundLossRate"] = function getOutboundLossRate() {
  return this._outboundLossRate;
};
prototype["getMediaSessionId"] = function getMediaSessionId() {
  return this._mediaSessionId;
};
prototype["getVoiceParticipantType"] = function getVoiceParticipantType() {};
prototype["getRTCConnectionId"] = function getRTCConnectionId() {
  return this._rtcConnectionId;
};
prototype["getMediaEngineConnectionId"] = function getMediaEngineConnectionId() {
  return this._mediaEngineConnectionId;
};
prototype["getVoiceVersion"] = function getVoiceVersion() {
  return this.voiceVersion;
};
prototype["getRtcWorkerVersion"] = function getRtcWorkerVersion() {
  return this.rtcWorkerVersion;
};
prototype["getDuration"] = function getDuration() {
  let num = 0;
  if (this._connectCompletedTime > 0) {
    num = TimeUtils.now() - tmp._connectCompletedTime;
  }
  let num2 = 0;
  if (num > 0) {
    num2 = num;
  }
  return num2;
};
prototype["getDurationSeconds"] = function getDurationSeconds() {
  return this.getDuration() / 1000;
};
prototype["getVoiceDurationStats"] = function getVoiceDurationStats() {
  const _voiceDuration = this._voiceDuration;
  let durationStats;
  if (_voiceDuration != null) {
    durationStats = _voiceDuration.getDurationStats();
  }
  if (durationStats == null) {
    durationStats = null;
  }
  return durationStats;
};
prototype["getPacketStats"] = function getPacketStats() {
  const _voiceQuality = this._voiceQuality;
  let packetStats;
  if (_voiceQuality != null) {
    packetStats = _voiceQuality.getPacketStats();
  }
  return packetStats;
};
prototype["getCreatedTime"] = function getCreatedTime() {
  return this._createdTime;
};
prototype["getSecureFramesState"] = function getSecureFramesState() {
  return this._secureFramesState;
};
prototype["getSecureFramesRosterMap"] = function getSecureFramesRosterMap() {
  return this._secureFramesRosterMap;
};
prototype["getUserIds"] = function getUserIds() {
  return this._userIds;
};
prototype["getIsUserConnected"] = function getIsUserConnected(arg0) {
  const _userIds = this._userIds;
  return _userIds.has(arg0);
};
prototype["getVideoHealthManager"] = function getVideoHealthManager() {
  return this._videoHealthManager;
};
prototype["getBandwidthEstimationExperiment"] = function getBandwidthEstimationExperiment() {
  return this._bandwidthEstimationExperiment;
};
prototype["hasActiveRemoteWants"] = function hasActiveRemoteWants() {
  const entries = Object.entries(this._remoteVideoSinkWants);
  return entries.some((item) => {
    [tmp, tmp2] = item;
    if (Number.isInteger(tmp)) {
      let tmp3 = 0 !== tmp2;
    } else {
      tmp3 = "any" !== tmp;
      if (tmp3) {
        let someResult;
        if ("pixelCounts" === tmp) {
          const _Object = Object;
          const values = Object.values(tmp2);
          someResult = values.some((item) => 0 !== item);
        }
        tmp3 = someResult;
      }
    }
    return tmp3;
  });
};
prototype["pauseStatsCollectionForUser"] = function pauseStatsCollectionForUser(userId, arg1) {
  const orCreateVideoQuality = this.getOrCreateVideoQuality();
  if (null != orCreateVideoQuality) {
    if (arg1) {
      const result = orCreateVideoQuality.addUserToStatsCollectionPausedSet(userId);
    } else {
      const result1 = orCreateVideoQuality.removeUserFromStatsCollectionPausedSet(userId);
    }
  } else {
    const logger = this.logger;
    logger.error("pauseStatsCollectionForUser: Unable to create videoQuality.");
  }
};
prototype["getOutboundStats"] = function getOutboundStats() {
  const orCreateVideoQuality = this.getOrCreateVideoQuality();
  let outboundStats = null;
  if (null != orCreateVideoQuality) {
    outboundStats = orCreateVideoQuality.getOutboundStats();
  }
  return outboundStats;
};
prototype["getInboundStats"] = function getInboundStats(arg0) {
  const orCreateVideoQuality = this.getOrCreateVideoQuality();
  let inboundStats = null;
  if (null != orCreateVideoQuality) {
    inboundStats = orCreateVideoQuality.getInboundStats(arg0);
  }
  return inboundStats;
};
prototype["setState"] = function setState(s) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  this.recordEvent({ c: constants11.SET_STATE, s });
  const logger = this.logger;
  logger.info("RTC connection state: " + this.state + " => " + s);
  this.state = s;
  const stateHistory = this.stateHistory;
  stateHistory.update(this.state);
  this.emit(
    RTCConnectionEvent.RTCConnectionEvent.State,
    s,
    { hostname: this.hostname, channelId: this.trueChannelId, context: this.context },
    obj,
  );
};
prototype["expeditedHeartbeat"] = function expeditedHeartbeat(arg0) {
  str = arg1;
  if (arg1 === undefined) {
    str = "";
  }
  let flag = arg2;
  if (arg2 === undefined) {
    flag = true;
  }
  const self = this;
  const _socket = this._socket;
  let expeditedHeartbeatResult = null != _socket;
  if (expeditedHeartbeatResult) {
    expeditedHeartbeatResult = _socket.expeditedHeartbeat(arg0, str, flag);
  }
  if (expeditedHeartbeatResult) {
    self._cancelReconnect();
  }
};
prototype["resetBackoff"] = function resetBackoff() {
  if (arg0 === undefined) {
    str = "";
  }
  const self = this;
  const _socket = this._socket;
  if (tmp) {
    self._cancelReconnect();
  }
};
prototype["setSelectedParticipant"] = function setSelectedParticipant(arg0) {
  const _localMediaSinkWantsManager = this._localMediaSinkWantsManager;
  if (_localMediaSinkWantsManager != null) {
    const result = _localMediaSinkWantsManager.setSelectedParticipant(arg0);
  }
};
prototype["setPipOpen"] = function setPipOpen(arg0) {
  const _localMediaSinkWantsManager = this._localMediaSinkWantsManager;
  if (_localMediaSinkWantsManager != null) {
    _localMediaSinkWantsManager.setPipOpen(arg0);
  }
};
prototype["setClipRecordUser"] = function setClipRecordUser(arg0, arg1, arg2) {
  const _connection = this._connection;
  if (_connection != null) {
    const setClipRecordUser = _connection.setClipRecordUser;
    if (setClipRecordUser != null) {
      setClipRecordUser(arg0, arg1, arg2);
    }
  }
};
prototype["setNoiseCancellationEnabled"] = function setNoiseCancellationEnabled(arg0) {
  this._numNoiseCancellationChanges = this._numNoiseCancellationChanges + 1;
  const _voiceDuration = this._voiceDuration;
  if (_voiceDuration != null) {
    const result = _voiceDuration.setNoiseCancellationEnabled(arg0);
  }
};
prototype["setSpatialAudioEnabled"] = function setSpatialAudioEnabled(arg0) {
  const _voiceDuration = this._voiceDuration;
  if (_voiceDuration != null) {
    const result = _voiceDuration.setSpatialAudioEnabled(arg0);
  }
};
prototype["setSpatialAudioActive"] = function setSpatialAudioActive(arg0) {
  const _voiceDuration = this._voiceDuration;
  if (_voiceDuration != null) {
    const result = _voiceDuration.setSpatialAudioActive(arg0);
  }
};
prototype["setAvSyncEnabled"] = function setAvSyncEnabled(arg0, arg1) {
  const _connection = this._connection;
  if (_connection != null) {
    _connection.setAvSyncEnabled(arg0, arg1);
  }
};
prototype["setVideoEncoderLatencyProfile"] = function setVideoEncoderLatencyProfile(_videoEncoderLatencyProfile) {
  this._videoEncoderLatencyProfile = _videoEncoderLatencyProfile;
  const _connection = this._connection;
  if (_connection != null) {
    const result = _connection.setVideoEncoderLatencyProfile(_videoEncoderLatencyProfile);
  }
};
prototype["setSimulcastDebugOverride"] = function setSimulcastDebugOverride(arg0, arg1, arg2) {
  let tmp = arg1 === this.context;
  if (tmp) {
    tmp = arg1 === constants6.DEFAULT;
  }
  if (tmp) {
    const _localMediaSinkWantsManager = this._localMediaSinkWantsManager;
    if (_localMediaSinkWantsManager != null) {
      const result = _localMediaSinkWantsManager.setSimulcastDebugOverride(arg0, arg2);
    }
  }
};
prototype["setVideoSize"] = function setVideoSize(arg0, width, arg2) {
  let isAndroidResult = null == width;
  if (!isAndroidResult) {
    isAndroidResult = PlatformUtils.isAndroid();
  }
  if (!isAndroidResult) {
    isAndroidResult = PlatformUtils.isIOS();
  }
  const self = this;
  if (!isAndroidResult) {
    const _localMediaSinkWantsManager = self._localMediaSinkWantsManager;
    if (_localMediaSinkWantsManager != null) {
      _localMediaSinkWantsManager.setVideoSize(arg0, width.width * width.height);
    }
  }
  const _goLiveQualityManager = self._goLiveQualityManager;
  if (_goLiveQualityManager != null) {
    _goLiveQualityManager.setVideoSize(arg0, width, arg2);
  }
};
prototype["clearJoinVoiceId"] = function clearJoinVoiceId() {
  this.joinVoiceId = null;
};
prototype["setNextChannelId"] = function setNextChannelId(channelId) {
  const self = this;
  this.recordEvent({ c: constants11.SET_NEXT_CHANNEL_ID });
  const channel = ChannelStore.getChannel(this.channelId);
  let type;
  if (channel != null) {
    type = channel.type;
  }
  const logger = self.logger;
  logger.info("Updating channel: " + channelId + "(" + type + ")");
  self._nextChannelId = channelId;
  const channelIds = self.channelIds;
  channelIds.add(channelId);
};
prototype["getNextChannelId"] = function getNextChannelId() {
  let _channelId = this._nextChannelId;
  if (_channelId == null) {
    _channelId = this._channelId;
  }
  return _channelId;
};
Object.defineProperty(prototype, "channelId", {
  get: function channelId() {
    return this._channelId;
  },
  set: undefined,
});
Object.defineProperty(prototype, "trueServerId", {
  get: function trueServerId() {
    const self = this;
    let channelId = this.streamServerId;
    if (channelId == null) {
      channelId = self.guildId;
    }
    if (channelId == null) {
      channelId = self.channelId;
    }
    return channelId;
  },
  set: undefined,
});
Object.defineProperty(prototype, "trueChannelId", {
  get: function trueChannelId() {
    const self = this;
    if (null == this.streamServerId) {
      let streamChannelId = self.channelId;
    } else if (null != self.streamChannelId) {
      streamChannelId = self.streamChannelId;
    } else {
      const obj = require("Integer")(self.streamServerId);
      streamChannelId = require("Integer")(self.streamServerId).prev().toString();
      str = require("Integer")(self.streamServerId).prev();
    }
    return streamChannelId;
  },
  set: undefined,
});
prototype["_cleanupSocket"] = function _cleanupSocket() {
  const self = this;
  const _socket = this._socket;
  if (null != _socket) {
    _socket.close();
    _socket.removeAllListeners();
    self._socket = null;
  }
  self._readyData = null;
  self._sfuEndpoint = null;
};
prototype["_chooseExperiments"] = function _chooseExperiments() {
  const self = this;
  let isDesktopResult = PlatformUtils.isDesktop();
  if (isDesktopResult) {
    isDesktopResult = self.context === constants6.DEFAULT;
  }
  items = [];
  if (isDesktopResult) {
    if (
      tmpResult.getDesktopGeneralPerfExperimentConfig("capture_processing_delay_estimator").skipSilentDelayEstimatorFfts
    ) {
      items.push("skip_silent_delay_estimator_ffts");
    }
    tmpResult = DesktopGeneralPerfExperiment;
  }
  if (self._recordingEnabled) {
    items.push("connection_log");
  }
  if (MediaEngineStore.supports(constants5.FIXED_KEYFRAME_INTERVAL)) {
    items.push("fixed_keyframe_interval");
  }
  const config = ProportionalVadIndicatorExperimentDefault.getConfig({ location: "_chooseExperiments" });
  if (config.enabled) {
    items.push("should_analyze_user_voice_volume");
  }
  if (config.dontEmitVolumeOnlySpeakingEvents) {
    items.push("dont_emit_volume_only_speaking_events");
  }
  const VoiceQualityScoringExperiment = VoiceQualityScoringExperiment2.VoiceQualityScoringExperiment;
  if (VoiceQualityScoringExperiment.getConfig({ location: "_chooseExperiments" }).enabled) {
    items.push("voice_quality_scoring");
  }
  let enabled = PlatformUtils.isWeb();
  if (enabled) {
    const BrowserTransceiverPaddingRemovalExperiment =
      BrowserTransceiverPaddingRemovalExperiment2.BrowserTransceiverPaddingRemovalExperiment;
    enabled = BrowserTransceiverPaddingRemovalExperiment.getConfig({ location: "RTCConnection" }).enabled;
  }
  if (enabled) {
    items.push("browser_transceiver_padding_removal");
  }
  const tmpResult9 = PlatformUtils;
  let enabled2 = PlatformUtils.isWeb();
  if (enabled2) {
    enabled2 = self.context === constants6.STREAM;
  }
  if (enabled2) {
    const WebScreenShareAudioExperiment = WebScreenShareAudioExperiment2.WebScreenShareAudioExperiment;
    enabled2 = WebScreenShareAudioExperiment.getConfig({ location: "RTCConnection" }).enabled;
  }
  if (enabled2) {
    items.push("web_screen_share_audio");
  }
  const tmpResult10 = PlatformUtils;
  if (tmpResult11.isWeb()) {
    if (self.context === constants6.STREAM) {
      if (self.isStreamSender()) {
        const WebStreamingOptimizationsExperiment =
          WebStreamingOptimizationsExperiment2.WebStreamingOptimizationsExperiment;
        const config1 = WebStreamingOptimizationsExperiment.getConfig({ location: "RTCConnection" });
        const degradationPreference = config1.degradationPreference;
        if ("maintain-framerate" === degradationPreference) {
          items.push("web_streaming_maintain_framerate");
        } else if ("balanced" === degradationPreference) {
          items.push("web_streaming_balanced");
        } else if ("maintain-resolution" === degradationPreference) {
          items.push("web_streaming_maintain_resolution");
          if (tmp18) {
            items.push("web_streaming_cpu_fallback");
          }
        }
        if (config1.motionContentHint) {
          items.push("web_streaming_motion_content_hint");
        }
      }
    }
  }
  tmpResult11 = PlatformUtils;
  if (tmpResult12.isIOS()) {
    const mode = VideoStabilizationExperimentDefault.getConfig({ location: "_chooseExperiments" }).mode;
    if ("standard" === mode) {
      items.push("ios_video_stabilization_standard");
    } else if ("low_latency" === mode) {
      items.push("ios_video_stabilization_low_latency");
    }
    const tmp8Result = VideoStabilizationExperimentDefault;
  }
  tmpResult12 = PlatformUtils;
  let isAndroidResult = PlatformUtils.isAndroid();
  if (isAndroidResult) {
    isAndroidResult = SurfaceDirectRendererExperiment.isSurfaceDirectRendererExperimentEnabled();
    const tmpResult14 = SurfaceDirectRendererExperiment;
  }
  if (isAndroidResult) {
    items.push(SurfaceDirectRendererExperiment.ANDROID_SURFACE_DIRECT_RENDERER_EXPERIMENT);
  }
  const tmpResult13 = PlatformUtils;
  if (tmpResult15.isLinux()) {
    const mode2 = LinuxGpuDecodeExperiment.getLinuxGpuDecodeExperimentConfig("_chooseExperiments").mode;
    let tmp28 = "disable_all" === mode2;
    if (!tmp28) {
      tmp28 = "disable_nvidia" === mode2 && MediaEngineStore.getHasNvidiaGpu();
      const tmp29 = "disable_nvidia" === mode2 && MediaEngineStore.getHasNvidiaGpu();
    }
    if (tmp28) {
      items.push("disable_electron_decode");
    }
    const tmpResult16 = LinuxGpuDecodeExperiment;
  }
  self._selectedExperiments = items;
  tmpResult15 = PlatformUtils;
};
prototype["_handleConnecting"] = function _handleConnecting() {
  const self = this;
  if (null != this.endpoint) {
    const channel = ChannelStore.getChannel(self.channelId);
    let type;
    if (channel != null) {
      type = channel.type;
    }
    const logger = self.logger;
    const _HermesInternal = HermesInternal;
    logger.info(
      "Connecting to RTC server " +
        self.endpoint +
        ", rtc-connection-id: " +
        self.getRTCConnectionId() +
        ", channel: " +
        self.channelId +
        "(" +
        type +
        ")",
    );
  }
  self.setState(constants3.CONNECTING);
};
prototype["_handleConnect"] = function _handleConnect(arg0) {
  const self = this;
  closure_1 = arg0;
  const token = this.token;
  this.reconnecting = false;
  if (null == token) {
    const _Error = Error;
    const error = new Error("RTCConnection._handleConnect(...): Token is missing.");
    throw error;
  } else {
    const logger = self.logger;
    logger.info("Connected to RTC server.");
    const prop = self._fetchAsyncResourcesPromise;
    prop.finally(() => {
      closure_1.identify({
        serverId: self.trueServerId,
        channelId: self.trueChannelId,
        userId: self.userId,
        sessionId: self.sessionId,
        token,
        maxDaveProtocolVersion: MediaEngineStore.getSupportedSecureFramesProtocolVersion(),
        video: MediaEngineStore.supports(constants5.VIDEO),
        streamParameters: MediaEngineStore.getVideoStreamParameters(self.context),
      });
      self.setState(constants3.AUTHENTICATING);
    });
  }
};
prototype["_handleDisconnect"] = function _handleDisconnect(arg0, arg1, code, reason) {
  const self = this;
  let tmp = null != arg0;
  if (tmp) {
    tmp = "Force Close" !== reason;
  }
  if (tmp) {
    const _daveKeyHolderLingerTracker = self._daveKeyHolderLingerTracker;
    _daveKeyHolderLingerTracker.socketDisconnected();
  }
  let _encountered_socket_failure = arg1;
  let logger = self.logger;
  logger.info(
    "Disconnected from RTC server, clean: " +
      arg1 +
      ", code: " +
      code +
      ", reason: " +
      reason +
      ", state: " +
      self.state,
  );
  if (!arg1) {
    _encountered_socket_failure = !self._connecting;
  }
  if (!_encountered_socket_failure) {
    _encountered_socket_failure = self._encountered_socket_failure;
  }
  if (!_encountered_socket_failure) {
    const obj3 = {};
    let merged = Object.assign(self._getAnalyticsProperties());
    ({ hostname: obj2.hostname, _connectCount: obj2.connect_count } = self);
    obj3.code = code;
    obj3.reason = reason;
    self(1259).track(constants.VOICE_CONNECTION_SOCKET_FAILURE, obj3);
    self._encountered_socket_failure = true;
    let obj = self(1259);
  }
  if (RTCConnectionStore.getRemoteDisconnectVoiceChannelId() === self.channelId) {
    const _connection = self._connection;
    if (_connection != null) {
      const result = _connection.wasRemoteDisconnected();
    }
  }
  if ("Force Close" === reason) {
    if (self.state !== constants3.DISCONNECTED) {
      let _sfuEndpointBeforeLoss = self._sfuEndpoint;
      if (_sfuEndpointBeforeLoss == null) {
        _sfuEndpointBeforeLoss = self._sfuEndpointBeforeLoss;
      }
      const obj4 = { sfuMigration: false, sfuEndpoint: _sfuEndpointBeforeLoss };
      const result1 = self._flushVideoStreamEndedEvents(reason, obj4);
      const result2 = self._flushVoiceStreamEndedEvents();
      _require = self.getMediaSessionId();
      const mediaEngine = MediaEngineStore.getMediaEngine();
      const codecSurvey = mediaEngine.getCodecSurvey();
      codecSurvey
        .then((result) => {
          const parsed = JSON.parse(result);
          if (null != parsed) {
            if (null != parsed.available_video_encoders) {
              if (null != parsed.available_video_decoders) {
                const obj2 = {};
                const merged = Object.assign(parsed);
                obj2.rtc_connection_id = self.getRTCConnectionId();
                obj2.media_session_id = media_session_id;
                AnalyticsUtilsDefault.track(constants.VOICE_CODEC_DETECTED, obj2);
              }
            }
          }
          const error = new Error("codec survey is not available");
          throw error;
        })
        .catch((error) => {
          const logger = self.logger;
          logger.warn(error);
        });
      self._trackMLSFailures({ recovered: false, downgraded: false });
      const obj5 = {
        reason,
        reconnect: tmp11,
        duration: self._getSfuFragmentDuration(),
        sfuMigration: false,
        sfuEndpoint: _sfuEndpointBeforeLoss,
        sfuTrailingGapMs: null,
      };
      let num3 = 0;
      if (null != self._sfuEndpointLossAt) {
        num3 = require("TimeUtils").now() - self._sfuEndpointLossAt;
        const obj7 = require("TimeUtils");
      }
      obj5.sfuTrailingGapMs = num3;
      const result3 = self._trackVoiceDisconnect(obj5);
      const result4 = self._trackSpatialAudioSessionEnded({ sfuMigration: false });
      const result5 = self._trackRemainingSecureFrameTransitions();
      const result6 = self._trackDaveRecipientSummary();
      const nextPromise = codecSurvey.then((result) => {
        const parsed = JSON.parse(result);
        if (null != parsed) {
          if (null != parsed.available_video_encoders) {
            if (null != parsed.available_video_decoders) {
              const obj2 = {};
              const merged = Object.assign(parsed);
              obj2.rtc_connection_id = self.getRTCConnectionId();
              obj2.media_session_id = media_session_id;
              AnalyticsUtilsDefault.track(constants.VOICE_CODEC_DETECTED, obj2);
            }
          }
        }
        const error = new Error("codec survey is not available");
        throw error;
      });
    }
    const result7 = self._resetPerConnectionAnalyticsState();
    self._inputCurrentlyDetected = false;
    self._connectCompletedTime = 0;
    self._mediaSessionId = null;
    self._sfuFragmentStartTime = 0;
    self._sfuFragmentPrecedingGapMs = 0;
    self._sfuEndpointLossAt = null;
    self._sfuFragmentStatsAtLoss = null;
    self._sfuSpatialNativeStatsAtLoss = null;
    self._sfuVideoEventsAtLoss = null;
    self._sfuVoiceEventsAtLoss = null;
    self._sfuBatteryAtLoss = null;
    self._fastUdpReconnectsAtFragmentStart = 0;
    self._sfuEndpointBeforeLoss = null;
    self._numSfuMigrations = 0;
    self._earlierFragmentVideoQualities = [];
    const _voiceQuality = self._voiceQuality;
    if (_voiceQuality != null) {
      _voiceQuality.stop();
    }
    self._voiceQuality = null;
    const _clearInterval = clearInterval;
    clearInterval(self._voiceQualityPeriodicStatsInterval);
    self._voiceQualityPeriodicStatsInterval = null;
    self._voiceQualityPeriodicStatsSequenceId = 0;
    const _voiceDuration = self._voiceDuration;
    if (_voiceDuration != null) {
      _voiceDuration.stop();
    }
    self._voiceDuration = null;
    const _spatialAudioSessionStats = self._spatialAudioSessionStats;
    if (_spatialAudioSessionStats != null) {
      _spatialAudioSessionStats.stop();
    }
    self._spatialAudioSessionStats = null;
    const _videoQuality = self._videoQuality;
    if (_videoQuality != null) {
      _videoQuality.stop();
    }
    self._videoQuality = null;
    self._videoHealthManager = null;
    const _localMediaSinkWantsManager = self._localMediaSinkWantsManager;
    if (_localMediaSinkWantsManager != null) {
      _localMediaSinkWantsManager.reset();
    }
    self._secureFramesState = null;
    const _Set = Set;
    items = [self.userId];
    set = new Set(items);
    self._userIds = set;
    const _secureFramesRosterMap = self._secureFramesRosterMap;
    _secureFramesRosterMap.clear();
    self._consecutiveMLSInvalidMessages = 0;
    const _secureFramesTransitionStates = self._secureFramesTransitionStates;
    _secureFramesTransitionStates.clear();
    self._secureFramesNextTransitionState = undefined;
    self._secureFramesLastExecutedTransitionId = undefined;
    const _daveJoinTimer = self._daveJoinTimer;
    _daveJoinTimer.socketLost();
    const tmp48 = new self(5703)();
    self._daveRecipientTracker = tmp48;
    const _daveKeyHolderLingerTracker2 = self._daveKeyHolderLingerTracker;
    _daveKeyHolderLingerTracker2.finish();
    const tmp53 = new self(5701)();
    self._daveKeyHolderLingerTracker = tmp53;
    self._davePassthroughInit = false;
    self._daveRecipientsActive = false;
    ({ _daveKeyHolderRoster, _updateDaveKeyHolders } = self);
    const result8 = _updateDaveKeyHolders(_daveKeyHolderRoster.reset());
    if (null != self._connection) {
      const _connection2 = self._connection;
      self._connection = null;
      self._hasCodecs = false;
      let reconnecting = self.reconnecting;
      if (!reconnecting) {
        reconnecting = tmp11;
      }
      _connection2.destroy(reconnecting);
    }
    self.protocol = null;
    self._readyData = null;
    self._sfuEndpoint = null;
    const obj6 = { willReconnect: tmp11 };
    self.setState(constants3.DISCONNECTED, obj6);
  } else {
    if (code !== require("RTCControlSocket").RTCSocketCloseCode.REPEATED_MLS_INVALID_MESSAGES) {
      if (code !== tmp12(2139).RTCSocketCloseCode.DAVE_DOWNGRADE_REFUSED) {
        if (code !== tmp12(2139).RTCSocketCloseCode.DAVE_INVALID_MESSAGE) {
          let _scheduleReconnectResult = self._scheduleReconnect();
        }
        const logger2 = self.logger;
        const result9 = _scheduleReconnectResult / 1000;
        const _HermesInternal = HermesInternal;
        logger2.warn(
          "Disconnect was not clean! reason=" + reason + ". Reconnecting in " + result9.toFixed(2) + " seconds.",
        );
      }
    }
    _scheduleReconnectResult = self._scheduleMLSFailureReconnect();
  }
};
prototype["_flushVideoStreamEndedEvents"] = function _flushVideoStreamEndedEvents(reason, arg1) {
  const self = this;
  const _videoQuality = this._videoQuality;
  if (null != _videoQuality) {
    let _sfuVideoEventsAtLoss = self._sfuVideoEventsAtLoss;
    if (_sfuVideoEventsAtLoss == null) {
      _sfuVideoEventsAtLoss = self._captureVideoStreamEndedEvents(_videoQuality);
    }
    const obj = { sfuMigration: tmp, sfuEndpoint: tmp2 };
    const result = self._getSfuFragmentAnalyticsProperties(obj);
    const senders = _sfuVideoEventsAtLoss.senders;
    for (const item10020 of senders) {
      let obj2 = AnalyticsUtilsDefault;
      let obj3 = {};
      let merged = Object.assign(item10020);
      obj3.reason = arg0;
      let merged1 = Object.assign(result);
      let trackResult = obj2.track(constants.VIDEO_STREAM_ENDED, obj3);
      continue;
    }
    if (null != _sfuVideoEventsAtLoss.callEnded) {
      AnalyticsUtilsDefault.track(constants.VIDEO_CALL_ENDED, _sfuVideoEventsAtLoss.callEnded);
    }
    const receivers = _sfuVideoEventsAtLoss.receivers;
    const values = receivers.values();
    for (const item10054 of values) {
      let obj5 = AnalyticsUtilsDefault;
      let obj6 = {};
      let merged2 = Object.assign(item10054);
      obj6.reason = arg0;
      let merged3 = Object.assign(result);
      let trackResult2 = obj5.track(constants.VIDEO_STREAM_ENDED, obj6);
      continue;
    }
  } else {
    const result1 = self._stopFragmentAnalytics(false);
  }
};
prototype["_captureVideoStreamEndedEvents"] = function _captureVideoStreamEndedEvents(_videoQuality) {
  _videoQuality.stop();
  const result = this._collectVideoStreamEndedEvents(_videoQuality);
  let tmp3 = result.senders.length > 0;
  if (!tmp3) {
    tmp3 = result.receivers.size > 0;
  }
  const result1 = this._stopFragmentAnalytics(tmp3);
  return result;
};
prototype["_flushFinalVideoStreamEndedEvents"] = function _flushFinalVideoStreamEndedEvents(reason) {
  const self = this;
  let _sfuEndpointBeforeLoss = this._sfuEndpoint;
  if (_sfuEndpointBeforeLoss == null) {
    _sfuEndpointBeforeLoss = self._sfuEndpointBeforeLoss;
  }
  const result = this._flushVideoStreamEndedEvents(reason, {
    sfuMigration: false,
    sfuEndpoint: _sfuEndpointBeforeLoss,
  });
  self._videoQuality = null;
};
prototype["_collectVideoStreamEndedEvents"] = function _collectVideoStreamEndedEvents(getOutboundStats) {
  const self = this;
  const obj = { senders: [], receivers: new Map(), callEnded: null };
  const obj2 = {};
  const merged = Object.assign(this._getAnalyticsProperties());
  const map = new Map();
  obj2.app_hardware_acceleration_enabled = CrossPlatformNativeUtilsDefault.getAppHardwareAccelerationEnabled();
  obj2.media_session_id = this.getMediaSessionId();
  obj2.guild_region = RTCRegionStore.getRegion(this.hostname);
  obj2.hostname = this.hostname;
  obj2.hardware_enabled = MediaEngineStore.getHardwareEncoding();
  if (this._sentVideo) {
    const outboundStats = getOutboundStats.getOutboundStats();
    const iter = outboundStats[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let num2 = nextResult.num_frames;
      let tmp9 = nextResult;
      if (num2 == null) {
        num2 = 0;
      }
      if (num2 > 0) {
        let senders = obj.senders;
        let obj4 = {};
        let merged1 = Object.assign(obj2);
        obj4.sender_user_id = self.userId;
        obj4.participant_type = "sender";
        let merged2 = Object.assign(tmp9);
        let merged3 = Object.assign(getOutboundStats.getNetworkStats());
        let merged4 = Object.assign(getOutboundStats.getCodecUsageStats("sender", self.userId));
        obj4.device_performance_class = getMediaPerformanceClassDefault();
        let arr = senders.push(obj4);
      }
      continue;
    }
    const cameraDurationStats = getOutboundStats.getCameraDurationStats();
    if (tmp11) {
      const obj5 = {};
      const merged5 = Object.assign(cameraDurationStats);
      obj5.media_session_id = self.getMediaSessionId();
      obj5.rtc_connection_id = self.getRTCConnectionId();
      obj5.connect_count = self._connectCount;
      obj.callEnded = obj5;
    }
    tmp11 = null != cameraDurationStats && cameraDurationStats.camera_enabled_duration > 0;
  }
  const inboundParticipants = getOutboundStats.getInboundParticipants();
  const iter2 = inboundParticipants[Symbol.iterator]();
  const nextResult1 = iter2.next();
  while (iter2 !== undefined) {
    let tmp17 = nextResult1;
    let inboundStats = getOutboundStats.getInboundStats(nextResult1);
    let num3;
    let tmp19 = inboundStats;
    if (inboundStats != null) {
      num3 = inboundStats.num_frames;
    }
    if (num3 == null) {
      num3 = 0;
    }
    if (num3 > 0) {
      let receivers = obj.receivers;
      let obj6 = {};
      let merged6 = Object.assign(obj2);
      obj6.sender_user_id = tmp17;
      obj6.participant_type = "receiver";
      let merged7 = Object.assign(tmp19);
      let merged8 = Object.assign(getOutboundStats.getNetworkStats());
      let merged9 = Object.assign(getOutboundStats.getCodecUsageStats("receiver", tmp17));
      let result = receivers.set(tmp17, obj6);
    }
    continue;
  }
  return obj;
};
prototype["_flushVoiceStreamEndedEvents"] = function _flushVoiceStreamEndedEvents() {
  const self = this;
  let _sfuVoiceEventsAtLoss = this._sfuVoiceEventsAtLoss;
  if (_sfuVoiceEventsAtLoss == null) {
    _sfuVoiceEventsAtLoss = self._collectVoiceStreamEndedEvents();
  }
  for (const item10008 of _sfuVoiceEventsAtLoss) {
    let obj = AnalyticsUtilsDefault;
    let trackResult = obj.track(constants.VOICE_STREAM_ENDED, item10008);
    continue;
  }
};
prototype["_collectVoiceStreamEndedEvents"] = function _collectVoiceStreamEndedEvents() {
  const self = this;
  const _voiceQuality = this._voiceQuality;
  if (null != _voiceQuality) {
    if (self.shouldReport()) {
      items = [];
      const outboundPacketsStats = _voiceQuality.getOutboundPacketsStats();
      const outboundBytesStats = _voiceQuality.getOutboundBytesStats();
      const outboundLatencyStats = _voiceQuality.getOutboundLatencyStats();
      const tmp6Result = flatRestDefault(_voiceQuality.getTransportStats(), [
        "transport_delay_ms",
        "transport_packet_count",
      ]);
      const tmp8Result = flatRestDefault(_voiceQuality.getAudioDeviceStats(), [
        "audio_device_delay_ms",
        "audio_device_total_delay_ms",
      ]);
      closure_3 = tmp8Result;
      if (null != self._voiceDuration) {
        const _voiceDuration = self._voiceDuration;
        const tmp4ResultResult = flatRestDefault(_voiceDuration.getDurationStats(), [
          "duration_connected_ms",
          "duration_speaking_ms",
        ]);
        const tmp4Result = flatRestDefault;
      }
      const _Math = Math;
      const rounded = Math.round(self.getAveragePing());
      let num = outboundPacketsStats.num_packets;
      if (num == null) {
        num = 0;
      }
      if (num > 0) {
        const obj = {};
        let merged = Object.assign(self._getAnalyticsProperties());
        obj.media_session_id = self.getMediaSessionId();
        ({ parentMediaSessionId: obj.parent_media_session_id, userId: obj.sender_user_id } = self);
        str = "streamer";
        if (self.context === constants6.DEFAULT) {
          str = "sender";
        }
        obj.participant_type = str;
        let merged1 = Object.assign(outboundPacketsStats);
        let merged2 = Object.assign(outboundBytesStats);
        let merged3 = Object.assign(outboundLatencyStats);
        let merged4 = Object.assign(tmp6Result);
        let merged5 = Object.assign(tmp8Result);
        let merged6 = Object.assign(tmp4ResultResult);
        obj.ping_average = rounded;
        obj.connect_count = self._connectCount;
        items.push(obj);
      }
      const inboundParticipants = _voiceQuality.getInboundParticipants();
      const item = inboundParticipants.forEach((sender_user_id) => {
        const inboundPacketsStats = _voiceQuality.getInboundPacketsStats(sender_user_id);
        let num = inboundPacketsStats.num_packets;
        if (num == null) {
          num = 0;
        }
        if (num > 0) {
          const obj2 = {};
          const merged = Object.assign(self._getAnalyticsProperties());
          obj2.media_session_id = self.getMediaSessionId();
          obj2.parent_media_session_id = self.parentMediaSessionId;
          obj2.sender_user_id = sender_user_id;
          obj2.participant_type = "receiver";
          const merged1 = Object.assign(inboundPacketsStats);
          const merged2 = Object.assign(_voiceQuality.getInboundBytesStats(sender_user_id));
          const merged3 = Object.assign(_voiceQuality.getInboundDurationStats(sender_user_id));
          const merged4 = Object.assign(_voiceQuality.getInboundJitterStats(sender_user_id));
          const merged5 = Object.assign(_voiceQuality.getInboundLatencyStats(sender_user_id));
          const merged6 = Object.assign(_voiceQuality.getInboundVoiceQualityStats(sender_user_id));
          const merged7 = Object.assign(closure_3);
          obj2.ping_average = rounded;
          obj2.connect_count = self._connectCount;
          items.push(obj2);
        }
      });
      return items;
    }
  }
  return [];
};
prototype["_getSfuFragmentAnalyticsProperties"] = function _getSfuFragmentAnalyticsProperties(sfuEndpoint) {
  sfuEndpoint = sfuEndpoint.sfuEndpoint;
  const obj = {
    sfu_migration: sfuEndpoint.sfuMigration,
    sfu_gap_ms: this._sfuFragmentPrecedingGapMs,
    num_sfu_migrations: this._numSfuMigrations,
    sfu_address: null,
    sfu_unique_id: null,
  };
  let address;
  if (sfuEndpoint != null) {
    address = sfuEndpoint.address;
  }
  obj.sfu_address = address;
  let uniqueId;
  if (sfuEndpoint != null) {
    uniqueId = sfuEndpoint.uniqueId;
  }
  obj.sfu_unique_id = uniqueId;
  return obj;
};
prototype["_getRemoteAudioSourceCount"] = function _getRemoteAudioSourceCount() {
  const self = this;
  const _localMediaSinkWantsManager = this._localMediaSinkWantsManager;
  let audioSSRCs;
  if (_localMediaSinkWantsManager != null) {
    audioSSRCs = _localMediaSinkWantsManager.getAudioSSRCs();
  }
  if (audioSSRCs == null) {
    audioSSRCs = {};
  }
  const keys = Object.keys(audioSSRCs);
  return keys.filter((item) => item !== self.userId).length;
};
prototype["_trackSpatialAudioSessionEnded"] = function _trackSpatialAudioSessionEnded(sfuMigration) {
  sfuMigration = sfuMigration.sfuMigration;
  const self = this;
  return (async () => {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp5 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_129_0 = undefined;
            closure_129_1 = undefined;
            const _spatialAudioSessionStats = self._spatialAudioSessionStats;
            if (null != _spatialAudioSessionStats) {
              const _sfuSpatialNativeStatsAtLoss = self._sfuSpatialNativeStatsAtLoss;
              self._sfuSpatialNativeStatsAtLoss = null;
              closure_0 = _sfuSpatialNativeStatsAtLoss;
              if (_sfuSpatialNativeStatsAtLoss == null) {
                closure_0 = _spatialAudioSessionStats.takeNativeStats();
              }
              if (null != _sfuSpatialNativeStatsAtLoss) {
                _spatialAudioSessionStats.dropNativeStats();
              }
              if (_spatialAudioSessionStats.shouldReport()) {
                channel = channel.getChannel(self.channelId);
                const obj5 = {};
                const merged = Object.assign(_spatialAudioSessionStats.getStats());
                obj5.media_session_id = self.getMediaSessionId();
                obj5.rtc_connection_id = self.getRTCConnectionId();
                obj5.sfu_migration = sfuMigration;
                ({ _numSfuMigrations: obj4.num_sfu_migrations, guildId: obj4.guild_id } = self);
                let type;
                if (channel != null) {
                  type = channel.type;
                }
                obj5.channel_type = type;
                obj5.context = self.context;
                mediaEngine = mediaEngine.getMediaEngine();
                obj5.spatial_audio_native_version = mediaEngine.getSpatialAudioVersion();
                closure_129_0 = obj5;
                c3 = 1;
                c4 = 1;
                const obj6 = { value: tmp19, done: false };
                return obj6;
              }
              tmp19 = closure_0;
            }
            c4 = 3;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 !== 2) {
          closure_129_1 = value;
          const obj7 = {};
          const merged1 = Object.assign(closure_129_0);
          const merged2 = Object.assign(closure_129_1);
          tmp2(tmp3[53]).track(constants.SPATIAL_AUDIO_SESSION_ENDED, obj7);
          const obj = tmp2(tmp3[53]);
        }
        c4 = 3;
        const obj8 = { value, done: true };
        return obj8;
      } catch (tmp28) {
        c4 = tmp;
        throw tmp28;
      }
    }
  })();
};
prototype["_trackVoiceDisconnect"] = function _trackVoiceDisconnect(sfuEndpoint) {
  sfuEndpoint = sfuEndpoint.sfuEndpoint;
  let obj4;
  closure_0 = undefined;
  let self = this;
  ({ reason, reconnect, duration, sfuMigration, sfuTrailingGapMs } = sfuEndpoint);
  let preferredRegion = null;
  if (RTCRegionStore.shouldIncludePreferredRegion()) {
    preferredRegion = RTCRegionStore.getPreferredRegion();
  }
  const settings = MediaEngineStore.getSettings();
  const channel = ChannelStore.getChannel(self.channelId);
  const connectionStats = MediaEngineStatsStore.getConnectionStats(self.getMediaEngineConnectionId());
  let prop;
  if (connectionStats != null) {
    const outbound = connectionStats.stats.rtp.outbound;
    const found = outbound.find((type) => "audio" === type.type);
    if (found != null) {
      prop = found.sampleRateMismatchPercent;
    }
  }
  const _connection = self._connection;
  let numFastUdpReconnects;
  if (_connection != null) {
    numFastUdpReconnects = _connection.getNumFastUdpReconnects();
  }
  let tmp11Result;
  if (null != self._voiceQuality) {
    const _voiceQuality = self._voiceQuality;
    tmp11Result = self(obj4[56])(_voiceQuality.getTransportStats(), ["decryption_failures", "routing_failures"]);
    const tmp11 = self(obj4[56]);
  }
  let tmp15Result;
  if (null != self._voiceQuality) {
    const _voiceQuality2 = self._voiceQuality;
    tmp15Result = self(obj4[56])(_voiceQuality2.getAudioDeviceStats(), [
      "input_device_restart_count",
      "output_device_restart_count",
      "input_device_time_to_first_audio",
      "output_device_time_to_first_audio",
      "input_device_buffer_overfull_count",
      "output_device_buffer_underrun_count",
      "input_device_buffer_size",
      "input_device_buffer_occupied_size_mean",
      "input_device_session_sample_rate",
      "output_device_session_sample_rate",
      "input_device_time_from_connect_to_first_audio_ms",
      "output_device_time_from_connect_to_first_audio_ms",
    ]);
    const tmp15 = self(obj4[56]);
  }
  obj4 = {};
  let merged = Object.assign(self._getAnalyticsProperties());
  obj4.hostname = self.hostname;
  let port;
  if (sfuEndpoint != null) {
    port = sfuEndpoint.port;
  }
  if (port == null) {
    port = self.port;
  }
  obj4.port = port;
  obj4.protocol = self.protocol;
  obj4.reconnect = reconnect;
  obj4.reason = reason;
  obj4.duration = duration;
  const merged1 = Object.assign(self._getSfuFragmentAnalyticsProperties({ sfuMigration, sfuEndpoint }));
  obj4.sfu_trailing_gap_ms = sfuTrailingGapMs;
  const merged2 = Object.assign(
    RTCConnectionStore.getUserVoiceSettingsStats(MediaEngineStore.getSettings(self.context)),
  );
  const _voiceQuality3 = self._voiceQuality;
  let packetStats;
  if (_voiceQuality3 != null) {
    packetStats = _voiceQuality3.getPacketStats();
  }
  const merged3 = Object.assign(packetStats);
  const _voiceQuality4 = self._voiceQuality;
  let bytesStats;
  if (_voiceQuality4 != null) {
    bytesStats = _voiceQuality4.getBytesStats();
  }
  const merged4 = Object.assign(bytesStats);
  const _voiceQuality5 = self._voiceQuality;
  let bufferStats;
  if (_voiceQuality5 != null) {
    bufferStats = _voiceQuality5.getBufferStats();
  }
  const merged5 = Object.assign(bufferStats);
  const _voiceQuality6 = self._voiceQuality;
  let networkStats;
  if (_voiceQuality6 != null) {
    networkStats = _voiceQuality6.getNetworkStats();
  }
  const merged6 = Object.assign(networkStats);
  const _voiceQuality7 = self._voiceQuality;
  let systemResourceStats;
  if (_voiceQuality7 != null) {
    systemResourceStats = _voiceQuality7.getSystemResourceStats();
  }
  const merged7 = Object.assign(systemResourceStats);
  const _voiceQuality8 = self._voiceQuality;
  let frameOpStats;
  if (_voiceQuality8 != null) {
    frameOpStats = _voiceQuality8.getFrameOpStats();
  }
  const merged8 = Object.assign(frameOpStats);
  const merged9 = Object.assign(tmp11Result);
  const _voiceQuality9 = self._voiceQuality;
  let e2EEStats;
  if (_voiceQuality9 != null) {
    e2EEStats = _voiceQuality9.getE2EEStats();
  }
  const merged10 = Object.assign(e2EEStats);
  const merged11 = Object.assign(tmp15Result);
  const _voiceQuality10 = self._voiceQuality;
  let audioLevelStats;
  if (_voiceQuality10 != null) {
    audioLevelStats = _voiceQuality10.getAudioLevelStats();
  }
  const merged12 = Object.assign(audioLevelStats);
  const _voiceDuration = self._voiceDuration;
  let durationStats;
  if (_voiceDuration != null) {
    durationStats = _voiceDuration.getDurationStats();
  }
  const merged13 = Object.assign(durationStats);
  const _voiceDuration2 = self._voiceDuration;
  let deprecatedDurationStats;
  if (_voiceDuration2 != null) {
    deprecatedDurationStats = _voiceDuration2.getDeprecatedDurationStats();
  }
  const merged14 = Object.assign(deprecatedDurationStats);
  const merged15 = Object.assign(DeviceFrecencyStore.getUsageStats());
  const merged16 = Object.assign(self.getAudioDeviceStates());
  const _systemResponsiveness = self._systemResponsiveness;
  let pttQueueLatencyStats;
  if (_systemResponsiveness != null) {
    pttQueueLatencyStats = _systemResponsiveness.getPttQueueLatencyStats();
  }
  const merged17 = Object.assign(pttQueueLatencyStats);
  obj4.num_noise_cancellation_changes = self._numNoiseCancellationChanges;
  obj4.media_session_id = self.getMediaSessionId();
  let bitrate = null;
  if (null != channel) {
    bitrate = channel.bitrate;
  }
  obj4.channel_bitrate = bitrate;
  obj4.cloudflare_best_region = preferredRegion;
  obj4.connect_count = self._connectCount;
  obj4.ping_average = Math.round(self.getAveragePing());
  obj4.ping_bad_count = self._pingBadCount;
  obj4.ping_timeout = self._pingTimeouts.length;
  obj4.input_detected = self._inputDetected;
  obj4.no_input_detected_notice = MediaEngineStore.getNoInputDetectedNotice();
  obj4.audio_input_mode = settings.mode;
  obj4.automatic_audio_input_sensitivity_enabled = settings.modeOptions.autoThreshold;
  obj4.audio_input_sensitivity = settings.modeOptions.threshold;
  ({
    echoCancellation: obj3.echo_cancellation_enabled,
    sidechainCompression: obj3.sidechain_compression_enabled,
    noiseSuppression: obj3.noise_suppression_enabled,
    noiseCancellation: obj3.noise_cancellation_enabled,
  } = settings);
  obj4.noise_canceller_error = self._noiseCancellationError;
  ({
    automaticGainControl: obj3.automatic_gain_control_enabled,
    outputVolume: obj3.voice_output_volume,
    inputVolume: obj3.voice_input_volume,
  } = settings);
  obj4.encryption_mode = self._encryptionMode;
  obj4.channel_count = self.channelIds.size;
  obj4.device_performance_class = self(obj4[55])();
  let diff = null;
  if (null != numFastUdpReconnects) {
    diff = numFastUdpReconnects - self._fastUdpReconnectsAtFragmentStart;
  }
  obj4.num_fast_udp_reconnects = diff;
  obj4.parent_media_session_id = self.parentMediaSessionId;
  const mediaEngine = MediaEngineStore.getMediaEngine();
  obj4.audio_subsystem = mediaEngine.getAudioSubsystem();
  const mediaEngine1 = MediaEngineStore.getMediaEngine();
  obj4.audio_layer = mediaEngine1.getAudioLayer();
  obj4.automatic_audio_subsystem = settings.automaticAudioSubsystem;
  obj4.participant_type = self.getVoiceParticipantType();
  obj4.audio_capture_sample_rate_mismatch_percent = prop;
  obj4.krisp_sdk_version = MediaEngineStore.getState().krispVersion;
  ({
    _secureFramesMaxConcurrentTransitions: obj3.secure_frames_max_concurrent_transitions,
    _secureFramesTransitionPrepareCount: obj3.secure_frames_transition_prepare_count,
    _secureFramesTransitionExecuteCount: obj3.secure_frames_transition_execute_count,
  } = self);
  obj4.vad_use_advanced_voice_activity = settings.modeOptions.vadUseKrisp;
  obj4.soundshare_experimental = MediaEngineStore.getExperimentalSoundshare();
  obj4.join_voice_id = self.joinVoiceId;
  obj4.bypass_system_input_processing = settings.bypassSystemInputProcessing;
  obj4.system_microphone_mode = MediaEngineStore.getSystemMicrophoneMode();
  obj4.output_audio_route_type = AudioRouteStore.getCurrentRouteType();
  const merged18 = Object.assign(self._sfuFragmentStatsAtLoss);
  closure_0 = self(function* () {
    let batteryLevelStats = value;
    if (value == null) {
      const _systemResources = batteryLevelStats._systemResources;
      batteryLevelStats = undefined;
      if (_systemResources != null) {
        batteryLevelStats = _systemResources.getBatteryLevelStats();
      }
    }
    yield batteryLevelStats;
    if (value == null) {
      value = { batteryUsageRounded: null };
    }
    return value;
  });
  items = [
    (function getBatteryLevel() {
      self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    })(),
    self(obj4[57]).getKrispModel(),
  ];
  if (MediaEngineStore.getKrispEnableStats()) {
    const mediaEngine2 = MediaEngineStore.getMediaEngine();
    let noiseCancellationStats = mediaEngine2.getNoiseCancellationStats();
  } else {
    noiseCancellationStats = Promise.resolve(null);
  }
  items[2] = noiseCancellationStats;
  const tmp47Result = self(obj4[57]);
  Promise.all(items).then((result) => {
    [, tmp2, tmp3] = result;
    const logger = self.logger;
    str = tmp2;
    if (tmp2 == null) {
      str = "null";
    }
    logger.log("[VOICE_DISCONNECT] krisp_nc_model: " + str);
    const obj2 = {};
    const merged = Object.assign(obj4);
    obj2.battery_usage = tmp;
    obj2.krisp_nc_model = tmp2;
    let lowNoiseMs;
    if (tmp3 != null) {
      lowNoiseMs = tmp3.lowNoiseMs;
    }
    obj2.duration_low_noise_detected_ms = lowNoiseMs;
    let mediumNoiseMs;
    if (tmp3 != null) {
      mediumNoiseMs = tmp3.mediumNoiseMs;
    }
    obj2.duration_medium_noise_detected_ms = mediumNoiseMs;
    let highNoiseMs;
    if (tmp3 != null) {
      highNoiseMs = tmp3.highNoiseMs;
    }
    obj2.duration_high_noise_detected_ms = highNoiseMs;
    let talkTimeMs;
    if (tmp3 != null) {
      talkTimeMs = tmp3.talkTimeMs;
    }
    obj2.duration_noise_cancellation_voice_detected_ms = talkTimeMs;
    AnalyticsUtilsDefault.track(constants.VOICE_DISCONNECT, obj2);
  });
  const allPromises = Promise.all(items);
};
prototype["_endSfuMigrationFragment"] = function _endSfuMigrationFragment(_sfuEndpointBeforeLoss, _sfuEndpointLossAt) {
  const self = this;
  let flag = 0 !== this._sfuFragmentStartTime;
  if (flag) {
    const obj = { sfuMigration: true, sfuEndpoint: _sfuEndpointBeforeLoss };
    const result = self._flushVideoStreamEndedEvents("sfu-migration", obj);
    const result1 = self._flushVoiceStreamEndedEvents();
    const obj2 = {
      reason: "sfu-migration",
      reconnect: true,
      duration: null,
      sfuMigration: true,
      sfuEndpoint: null,
      sfuTrailingGapMs: 0,
    };
    const _Math = Math;
    obj2.duration = Math.max(0, _sfuEndpointLossAt - self._sfuFragmentStartTime);
    obj2.sfuEndpoint = _sfuEndpointBeforeLoss;
    const result2 = self._trackVoiceDisconnect(obj2);
    const result3 = self._trackSpatialAudioSessionEnded({ sfuMigration: true });
    const _spatialAudioSessionStats = self._spatialAudioSessionStats;
    if (_spatialAudioSessionStats != null) {
      _spatialAudioSessionStats.freeze();
    }
    self._numSfuMigrations = self._numSfuMigrations + 1;
    const _voiceQuality = self._voiceQuality;
    if (_voiceQuality != null) {
      _voiceQuality.stop();
    }
    const _voiceQuality2 = self._voiceQuality;
    if (_voiceQuality2 != null) {
      _voiceQuality2.removeAllListeners();
    }
    const result4 = self._resetPerConnectionAnalyticsState();
    self._rtcConnectionId = v1.v4();
    const obj5 = { type: "RTC_CONNECTION_UPDATE_ID", connection: self };
    DispatcherDefault.dispatch(obj5);
    self._sfuFragmentStartTime = 0;
    self._sfuFragmentStatsAtLoss = null;
    self._sfuSpatialNativeStatsAtLoss = null;
    self._sfuVideoEventsAtLoss = null;
    self._sfuVoiceEventsAtLoss = null;
    self._sfuBatteryAtLoss = null;
    flag = true;
  }
  return flag;
};
prototype["_startSfuMigrationFragment"] = function _startSfuMigrationFragment(nowResult, _sfuFragmentPrecedingGapMs) {
  const self = this;
  this._connectCount = this._connectCount + 1;
  const _connection = this._connection;
  if (null != _connection) {
    const result = self._startPerConnectionCollectors(_connection, self._voiceQuality);
    const _voiceDuration = self._voiceDuration;
    if (_voiceDuration != null) {
      _voiceDuration.restartForFragment();
    }
    const _spatialAudioSessionStats = self._spatialAudioSessionStats;
    if (_spatialAudioSessionStats != null) {
      _spatialAudioSessionStats.restartForFragment(self._getRemoteAudioSourceCount());
    }
    self._inputDetected = self._inputCurrentlyDetected;
    let num = _connection.getNumFastUdpReconnects();
    if (num == null) {
      num = 0;
    }
    self._fastUdpReconnectsAtFragmentStart = num;
    const _videoQuality = self._videoQuality;
    if (null != _videoQuality) {
      const prop = self._earlierFragmentVideoQualities;
      prop.push(_videoQuality);
      self._videoQuality = null;
      const orCreateVideoQuality = self.getOrCreateVideoQuality();
      if (orCreateVideoQuality != null) {
        const obj = { continueTimeline: 0 === _sfuFragmentPrecedingGapMs };
        orCreateVideoQuality.seedFrom(_videoQuality, obj);
      }
    }
  }
  self._sfuFragmentStartTime = nowResult;
  self._sfuFragmentPrecedingGapMs = _sfuFragmentPrecedingGapMs;
};
prototype["_stopFragmentAnalytics"] = function _stopFragmentAnalytics() {};
prototype["_restartFragmentAnalytics"] = function _restartFragmentAnalytics() {};
prototype["_resetPerConnectionAnalyticsState"] = function _resetPerConnectionAnalyticsState() {
  this._pings = [];
  this._pingTimeouts = [];
  this._pingBadCount = 0;
  this._inputDetected = false;
  this._noiseCancellationError = 0;
  this._numNoiseCancellationChanges = 0;
  this._secureFramesMaxConcurrentTransitions = 0;
  this._secureFramesTransitionPrepareCount = 0;
  this._secureFramesTransitionExecuteCount = 0;
};
prototype["_startPerConnectionCollectors"] = function _startPerConnectionCollectors(_connection, _voiceQuality) {
  const self = this;
  this._voiceQuality = new VoiceQualityDefault(_connection);
  if (null != _voiceQuality) {
    _voiceQuality = self._voiceQuality;
    _voiceQuality.seedFrom(_voiceQuality);
  }
  const _voiceQuality2 = self._voiceQuality;
  _voiceQuality2.start();
  const _voiceQuality3 = self._voiceQuality;
  _voiceQuality3.on(VoiceQuality.VoiceQualityEvent.InputDeviceSampleRateChanged, (sampleRate) => {
    DispatcherDefault.dispatch({ type: "AUDIO_INPUT_DEVICE_SAMPLE_RATE_CHANGED", sampleRate });
  });
  const _systemResponsiveness = self._systemResponsiveness;
  if (_systemResponsiveness != null) {
    _systemResponsiveness.stop();
  }
  const tmp3 = new VoiceQualityDefault(_connection);
  self._systemResponsiveness = new SystemResponsivenessDefault(_connection);
  const _systemResponsiveness2 = self._systemResponsiveness;
  _systemResponsiveness2.start();
  const tmp8 = new SystemResponsivenessDefault(_connection);
  self._systemResources = new SystemResourcesDefault();
  const _systemResources = self._systemResources;
  _systemResources.setLastBattery();
  const tmp10 = new SystemResourcesDefault();
};
prototype["_getSfuFragmentDuration"] = function _getSfuFragmentDuration() {
  const self = this;
  if (0 === this._sfuFragmentStartTime) {
    duration = self.getDuration();
  } else {
    let _sfuEndpointLossAt = self._sfuEndpointLossAt;
    if (_sfuEndpointLossAt == null) {
      _sfuEndpointLossAt = TimeUtils.now();
    }
    duration = Math.max(0, _sfuEndpointLossAt - self._sfuFragmentStartTime);
  }
  return duration;
};
prototype["_freezeSfuFragmentAtEndpointLoss"] = function _freezeSfuFragmentAtEndpointLoss() {
  const self = this;
  this._sfuEndpointLossAt = TimeUtils.now();
  const result = this._stopFragmentAnalytics(false);
  const _spatialAudioSessionStats = this._spatialAudioSessionStats;
  if (_spatialAudioSessionStats != null) {
    _spatialAudioSessionStats.freeze();
  }
  const _spatialAudioSessionStats2 = self._spatialAudioSessionStats;
  let takeNativeStatsResult;
  if (_spatialAudioSessionStats2 != null) {
    takeNativeStatsResult = _spatialAudioSessionStats2.takeNativeStats();
  }
  if (takeNativeStatsResult == null) {
    takeNativeStatsResult = null;
  }
  self._sfuSpatialNativeStatsAtLoss = takeNativeStatsResult;
  const _voiceQuality = self._voiceQuality;
  if (_voiceQuality != null) {
    _voiceQuality.stop();
  }
  const _systemResponsiveness = self._systemResponsiveness;
  if (_systemResponsiveness != null) {
    _systemResponsiveness.stop();
  }
  const _videoQuality = self._videoQuality;
  if (null != _videoQuality) {
    self._sfuVideoEventsAtLoss = self._captureVideoStreamEndedEvents(_videoQuality);
  }
  self._sfuVoiceEventsAtLoss = self._collectVoiceStreamEndedEvents();
  const _voiceQuality2 = self._voiceQuality;
  let networkStats;
  if (_voiceQuality2 != null) {
    networkStats = _voiceQuality2.getNetworkStats();
  }
  const obj2 = {};
  const merged = Object.assign(networkStats);
  const _voiceQuality3 = self._voiceQuality;
  let systemResourceStats;
  if (_voiceQuality3 != null) {
    systemResourceStats = _voiceQuality3.getSystemResourceStats();
  }
  const merged1 = Object.assign(systemResourceStats);
  const _voiceDuration = self._voiceDuration;
  let durationStats;
  if (_voiceDuration != null) {
    durationStats = _voiceDuration.getDurationStats();
  }
  const merged2 = Object.assign(durationStats);
  const _voiceDuration2 = self._voiceDuration;
  let deprecatedDurationStats;
  if (_voiceDuration2 != null) {
    deprecatedDurationStats = _voiceDuration2.getDeprecatedDurationStats();
  }
  const merged3 = Object.assign(deprecatedDurationStats);
  const _systemResponsiveness2 = self._systemResponsiveness;
  let pttQueueLatencyStats;
  if (_systemResponsiveness2 != null) {
    pttQueueLatencyStats = _systemResponsiveness2.getPttQueueLatencyStats();
  }
  const merged4 = Object.assign(pttQueueLatencyStats);
  obj2.ping_average = Math.round(self.getAveragePing());
  obj2.ping_bad_count = self._pingBadCount;
  obj2.ping_timeout = self._pingTimeouts.length;
  obj2.input_detected = self._inputDetected;
  self._sfuFragmentStatsAtLoss = obj2;
  const _systemResources = self._systemResources;
  let batteryLevelStats;
  if (_systemResources != null) {
    batteryLevelStats = _systemResources.getBatteryLevelStats();
  }
  if (batteryLevelStats == null) {
    batteryLevelStats = null;
  }
  self._sfuBatteryAtLoss = batteryLevelStats;
};
prototype["_handleResuming"] = function _handleResuming() {
  const _connection = this._connection;
  if (_connection != null) {
    _connection.fastUdpReconnect();
  }
  const _connection2 = this._connection;
  if (_connection2 != null) {
    _connection2.clearAllSpeaking();
  }
};
prototype["_setAvx512EntropyHistogramIfSupported"] = function _setAvx512EntropyHistogramIfSupported(connectResult) {
  closure_0 = connectResult;
  const self = this;
  return (async () => {
    if (dependencyMap === 2) {
      dependencyMap = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        dependencyMap = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            dependencyMap = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            c1 = 1;
            dependencyMap = 1;
            const obj4 = { value: getAvx512EntropyHistogramSupported(), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          dependencyMap = 3;
          throw value;
        } else if (arg0 === 2) {
          dependencyMap = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          let tmp6 = value;
          if (value) {
            tmp6 = closure_128_1._connection === closure_128_0;
          }
          if (tmp6) {
            const result = closure_128_0.setAvx512EntropyHistogram(
              tmp2(dependencyMap[61]).getIsAvx512EntropyHistogramEnabled("RTCConnection"),
            );
            const obj = tmp2(dependencyMap[61]);
          }
          dependencyMap = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp16) {
        dependencyMap = tmp;
        throw tmp16;
      }
    }
  })();
};
prototype["_handleSelectProtocolAck"] = function _handleSelectProtocolAck() {
  this._selectProtocolAckAt = performance.now();
};
prototype["_handleReady"] = function _handleReady(socket, address, port, modes, ssrc, streamParameters, items) {
  const self = this;
  if (items == null) {
    items = [];
  }
  this._chooseExperiments(items);
  if (0 === streamParameters.length) {
    const obj = { type: constants8.VIDEO, rid: "100", ssrc: ssrc + 1, rtxSsrc: ssrc + 2, quality: 100, active: false };
    streamParameters.push(obj);
  }
  const obj2 = { socket, ssrc, streamParameters };
  self._readyData = obj2;
  let _sfuEndpoint = null;
  if (null != address) {
    _sfuEndpoint = null;
    if (null != port) {
      _sfuEndpoint = null;
      if (null != modes) {
        const obj3 = { address, port, modes };
        _sfuEndpoint = obj3;
      }
    }
  }
  if (_sfuEndpoint == null) {
    _sfuEndpoint = self._sfuEndpoint;
  }
  if (null == _sfuEndpoint) {
    self.port = null;
    const logger = self.logger;
    const _HermesInternal = HermesInternal;
    logger.info(
      "READY did not include an SFU endpoint; waiting for sfu_update. supportsSfuUpdate=" + socket.supportsSfuUpdate(),
    );
    self.setState(constants3.AWAITING_ENDPOINT);
  } else {
    const result = self._connectMediaEngineWithEndpoint(_sfuEndpoint, obj2);
  }
};
prototype["_connectMediaEngineWithEndpoint"] = function _connectMediaEngineWithEndpoint(_sfuEndpoint, _readyData) {
  const self = this;
  importDefault = _sfuEndpoint;
  const socket = _readyData.socket;
  c3 = undefined;
  closure_4 = undefined;
  _require = undefined;
  this._sfuEndpoint = _sfuEndpoint;
  this.protocol = null;
  ({ ssrc, streamParameters } = _readyData);
  this.setState(constants3.RTC_CONNECTING);
  this.port = _sfuEndpoint.port;
  const ProcessBoostExperiment = require("ProcessBoostExperiment").ProcessBoostExperiment;
  const config = ProcessBoostExperiment.getConfig({ location: "media_engine_connect" });
  ({ processPriority, threadPriorityConfiguration } = config);
  const mediaEngine = MediaEngineStore.getMediaEngine();
  const persistentCodesEnabled = SecureFramesPersistedStore.getPersistentCodesEnabled();
  const staticAuthSessionId = AuthenticationStore.getStaticAuthSessionId();
  let obj2 = {
    ssrc,
    address: _sfuEndpoint.address,
    port: _sfuEndpoint.port,
    modes: _sfuEndpoint.modes,
    experiments: self._selectedExperiments,
    streamParameters,
    videoSupported: null,
    qosEnabled: null,
    signingKeyId: null,
    processPriority: null,
    threadPriorityConfiguration: null,
  };
  const tmp2Result = require("TimeUtils");
  ({ context, userId } = self);
  obj2.videoSupported = MediaEngineStore.supports(constants5.VIDEO);
  obj2.qosEnabled = MediaEngineStore.getQoS();
  let tmp9;
  if (persistentCodesEnabled) {
    tmp9 = staticAuthSessionId;
  }
  obj2.signingKeyId = tmp9;
  obj2.processPriority = processPriority;
  obj2.threadPriorityConfiguration = threadPriorityConfiguration;
  let merged = Object.assign(self.getExtraConnectionOptions());
  const connectResult = mediaEngine.connect(context, userId, obj2);
  c3 = connectResult;
  const nowResult = require("TimeUtils").now();
  self._mediaEngineConnectDuration = require("TimeUtils").now() - nowResult;
  const tmp2Result3 = require("TimeUtils");
  let isWebResult = require("PlatformUtils").isWeb();
  if (isWebResult) {
    isWebResult = !closure_25;
  }
  if (isWebResult) {
    require("SentryUtils").captureMessage("Browser does not support Unified Plan");
    const obj8 = require("SentryUtils");
  }
  connectResult.setUseElectronVideo(mediaEngine.supports(constants5.ELECTRON_VIDEO));
  let result = self.configureMediaConnection(connectResult);
  let guild = null;
  if (null != self.guildId) {
    guild = GuildStore.getGuild(self.guildId);
  }
  let premiumTier;
  if (guild != null) {
    premiumTier = guild.premiumTier;
  }
  closure_4 = premiumTier === TIER_1.TIER_1;
  const tmp2Result4 = require("PlatformUtils");
  _require = require("PremiumUtils").canStreamQuality(
    require("PremiumUtils").StreamQuality.MID,
    UserStore.getCurrentUser(),
  );
  let result1 = connectResult.setCalcMaxBitrateFunc((videoCodec) => {
    ({ height, framerate } = videoCodec);
    let tmp = height > 0;
    if (tmp) {
      tmp = height <= 720;
    }
    if (height === set.RESOLUTION_1080) {
      if (framerate === FPS_30.FPS_30) {
        const tmp6Result = getFrontierTuningConfigIfEligibleDefault(
          "RTCConnection",
          UserStore.getCurrentUser(),
          self.guildId,
        );
        let maxBitrate;
        if (tmp6Result != null) {
          maxBitrate = tmp6Result.maxBitrate;
        }
        if (null != maxBitrate) {
          return tmp6Result.maxBitrate;
        }
      }
    }
    if (closure_4) {
      if (!closure_0) {
        if (tmp) {
          if (!tmp2) {
            const ServerLadderExperiment = ServerLadderExperiment2.ServerLadderExperiment;
            let bitrate = ServerLadderExperiment.getConfig({ location: "RTCConnection" }).bitrate;
          }
          return bitrate;
        }
      }
    }
    let bitrate1 = null;
    if ("AV1" === videoCodec.videoCodec) {
      if (0 !== height) {
        bitrate1 = null;
        if (tmp) {
          bitrate1 = null;
        }
      }
      const AV1StreamBitrateReductionExperiment = AV1BitrateTuningExperiment.AV1StreamBitrateReductionExperiment;
      bitrate1 = AV1StreamBitrateReductionExperiment.getConfig({ location: "RTCConnection" }).bitrate;
    }
    bitrate = bitrate1;
    tmp2 = framerate <= 30;
  });
  if (self.context === constants6.STREAM) {
    if ("streamer" === self.getVoiceParticipantType()) {
      const tmp20ResultResult = tmp20(tmp3[64])("RTCConnection", UserStore.getCurrentUser(), self.guildId);
      let maxResolution;
      if (tmp20ResultResult != null) {
        maxResolution = tmp20ResultResult.maxResolution;
      }
      let num = null;
      if (maxResolution === RESOLUTION_1080.RESOLUTION_1080) {
        num = 921600;
      }
      const result2 = connectResult.setFakeGoLiveEncodePixelCount(num);
      const tmp20Result = tmp20(tmp3[64]);
    }
  }
  if (MediaEngineStore.supports(constants5.IMAGE_QUALITY_MEASUREMENT)) {
    const result3 = connectResult.setVideoQualityMeasurement(
      "imageQualityWebrtcPsnrDb:5000,imageQualityVmaf_v061:5000,hwdec,singleCpuCopy",
    );
    connectResult.setSingleCpuCopy(true);
    const result4 = self._setAvx512EntropyHistogramIfSupported(connectResult);
  }
  const result5 = connectResult.setVideoEncoderExperiments(
    MediaEngineStore.getVideoEncoderExperiments(self.context, self.getVoiceParticipantType()),
  );
  const result6 = connectResult.setVideoEncoderLatencyProfile(self._videoEncoderLatencyProfile);
  connectResult.on(
    require("BaseConnectionEvent").BaseConnectionEvent.Speaking,
    (arg0, _lastSentSpeakingStatus, _lastSentSSRC) => {
      if (self.userId === arg0) {
        self.sendSpeaking(_lastSentSpeakingStatus, _lastSentSSRC);
      }
      self.emit(RTCConnectionEvent.RTCConnectionEvent.Speaking, arg0, _lastSentSpeakingStatus);
    },
  );
  connectResult.on(require("BaseConnectionEvent").BaseConnectionEvent.NativeMuteChanged, (arg0) => {
    if (self.context === constants6.DEFAULT) {
      NativeMuteManagerDefault.nativeMuteChanged(arg0);
    }
  });
  connectResult.on(
    require("BaseConnectionEvent").BaseConnectionEvent.Video,
    (userId, streamId, audioSsrc, arg3, rtxSsrc, videoStreamParameters) => {
      closure_0 = userId;
      let num = audioSsrc;
      let num2 = arg3;
      const obj2 = { userId, streamId, audioSsrc, videoSsrc: null, rtxSsrc: null, videoStreamParameters: null };
      let num3 = arg3;
      if (arg3 == null) {
        num3 = 0;
      }
      let num4 = rtxSsrc;
      obj2.videoSsrc = num3;
      obj2.rtxSsrc = rtxSsrc;
      obj2.videoStreamParameters = videoStreamParameters;
      self._handleVideoStreamId(obj2);
      if (self.userId === userId) {
        if (num == null) {
          num = 0;
        }
        if (num2 == null) {
          num2 = 0;
        }
        if (num4 == null) {
          num4 = 0;
        }
        self.sendVideo(num, num2, num4, videoStreamParameters);
        if (videoStreamParameters != null) {
          const item = videoStreamParameters.forEach((quality) => {
            if (100 === quality.quality) {
              self.emit(
                RTCConnectionEvent.RTCConnectionEvent.VideoSourceQualityChanged,
                self.guildId,
                self.channelId,
                closure_0,
                quality.maxResolution,
                quality.maxFrameRate,
                self.context,
              );
            }
          });
        }
      }
    },
  );
  connectResult.on(require("BaseConnectionEvent").BaseConnectionEvent.FirstFrame, (arg0, arg1, arg2) => {
    if (null != self._localMediaSinkWantsManager) {
      const _localMediaSinkWantsManager = self._localMediaSinkWantsManager;
      const result = _localMediaSinkWantsManager.setFirstFrameReceived(arg1);
      self.emit(
        RTCConnectionEvent.RTCConnectionEvent.Video,
        self.guildId,
        self.channelId,
        arg0,
        arg2,
        self.streamServerId,
      );
    }
    if (null != self._goLiveQualityManager) {
      self.emit(
        RTCConnectionEvent.RTCConnectionEvent.Video,
        self.guildId,
        self.channelId,
        arg0,
        arg2,
        self.streamServerId,
      );
    }
  });
  connectResult.on(require("BaseConnectionEvent").BaseConnectionEvent.Silence, (arg0) => {
    self._inputCurrentlyDetected = !arg0;
    let _inputDetected = self._inputDetected;
    if (!_inputDetected) {
      _inputDetected = !arg0;
    }
    self._inputDetected = _inputDetected;
  });
  connectResult.on(require("BaseConnectionEvent").BaseConnectionEvent.Connected, (protocol, sdp) => {
    let succeedResult = self;
    const logger = self.logger;
    let _backoff = globalThis;
    logger.info("RTC connected to media server: " + config.address + ":" + config.port);
    if (socket === self._socket) {
      if (_undefined === succeedResult._connection) {
        const result = succeedResult._startPerConnectionCollectors(_undefined);
        succeedResult._voiceQualityPeriodicStatsSequenceId = 0;
        const _setInterval = setInterval;
        succeedResult._voiceQualityPeriodicStatsInterval = setInterval(
          succeedResult._handleVoiceQualityPeriodicsStats,
          300000,
        );
        succeedResult._noiseCancellationError = 0;
        let selectProtocol = dependencyMap;
        const tmp9 = new VoiceDurationDefault(succeedResult.userId, _undefined);
        succeedResult._voiceDuration = tmp9;
        const _voiceDuration = succeedResult._voiceDuration;
        const selfMute = _undefined.getSelfMute();
        _voiceDuration.start(selfMute, _undefined.getSelfDeaf());
        const _spatialAudioSessionStats = succeedResult._spatialAudioSessionStats;
        if (_spatialAudioSessionStats != null) {
          _spatialAudioSessionStats.stop();
        }
        succeedResult._spatialAudioSessionStats = null;
        if (succeedResult.context === constants6.DEFAULT) {
          const tmp18 = new SpatialAudioSessionStatsDefault();
          succeedResult._spatialAudioSessionStats = tmp18;
          const _spatialAudioSessionStats2 = succeedResult._spatialAudioSessionStats;
          const result1 = _spatialAudioSessionStats2.setRemoteAudioSourceCount(
            succeedResult._getRemoteAudioSourceCount(),
          );
          const _spatialAudioSessionStats3 = succeedResult._spatialAudioSessionStats;
          _spatialAudioSessionStats3.start();
        }
        succeedResult.protocol = protocol;
        if ("udp" !== protocol) {
          if ("webrtc" === protocol) {
            const logger4 = succeedResult.logger;
            logger4.info("Sending local SDP to RTC server.");
            const _handleSDP = succeedResult._handleSDP;
            socket.once(RTCControlSocket.SocketEvent.SDP, _handleSDP.bind(succeedResult));
            succeedResult._selectProtocolAckAt = null;
            const _performance = performance;
            succeedResult._selectProtocolSentAt = performance.now();
            protocol = socket.selectProtocol(protocol, succeedResult.getRTCConnectionId(), sdp);
            _backoff = succeedResult._backoff;
            succeedResult = _backoff.succeed();
          } else {
            const logger3 = succeedResult.logger;
            logger3.error("Unable to determine protocol.");
          }
        }
        const logger5 = succeedResult.logger;
        logger5.info("Sending UDP info to RTC server.", sdp, succeedResult._selectedExperiments);
        if (null == succeedResult._sfuEndpoint) {
          const logger7 = succeedResult.logger;
          logger7.info("Clearing SFU endpoint before SELECT_PROTOCOL.");
          _undefined.setUdpEndpoint(null);
        } else {
          const _sfuEndpoint = succeedResult._sfuEndpoint;
          if (!tmp30) {
            const logger6 = succeedResult.logger;
            logger6.info(
              "Retargeting SFU endpoint to " +
                succeedResult._sfuEndpoint.address +
                ":" +
                succeedResult._sfuEndpoint.port,
            );
            const obj = { address: succeedResult._sfuEndpoint.address, port: succeedResult._sfuEndpoint.port };
            _undefined.setUdpEndpoint(obj);
          }
          tmp30 = null != config && config.address === _sfuEndpoint.address && config.port === _sfuEndpoint.port;
        }
        socket.once(RTCControlSocket.SocketEvent.Encryption, (_encryptionMode, secretKey) => {
          if (encryption === _connection._connection) {
            encryption.setEncryption(_encryptionMode, secretKey);
            tmp._encryptionMode = _encryptionMode;
          }
        });
        succeedResult._selectProtocolAckAt = null;
        const _performance2 = _backoff.performance;
        succeedResult._selectProtocolSentAt = _performance2.now();
        selectProtocol = socket.selectProtocol;
        _backoff = selectProtocol(
          protocol,
          succeedResult.getRTCConnectionId(),
          sdp,
          succeedResult._selectedExperiments,
        );
      }
    }
    const logger2 = succeedResult.logger;
    logger2.warn("Ignoring connected event from stale RTC connection.");
  });
  connectResult.on(require("BaseConnectionEvent").BaseConnectionEvent.VideoEncoderFallback, (codecs) => {
    const channel = ChannelStore.getChannel(self.channelId);
    let type;
    if (channel != null) {
      type = channel.type;
    }
    if (type === constants2.GUILD_STAGE_VOICE) {
      if (!self._videoEncoderFallbackSuppressed) {
        const logger2 = self.logger;
        logger2.info("Suppressing video encoder fallback: stage channel");
        self._videoEncoderFallbackSuppressed = true;
      }
    } else {
      const found = codecs.filter((type) => "video" === type.type);
      const mapped = found.map((name) => name.name);
      const logger = self.logger;
      const _HermesInternal = HermesInternal;
      logger.info(
        "The originally selected video encoder is not working, fallback to the other available encoders: " +
          mapped.join(","),
      );
      const obj = { codecs };
      socket.updateSession(obj);
    }
  });
  connectResult.on(require("BaseConnectionEvent").BaseConnectionEvent.VideoDecoderFallback, (codecs) => {
    const channel = ChannelStore.getChannel(self.channelId);
    let type;
    if (channel != null) {
      type = channel.type;
    }
    if (type === constants2.GUILD_STAGE_VOICE) {
      if (!self._videoDecoderFallbackSuppressed) {
        const logger2 = self.logger;
        logger2.info("Suppressing video decoder fallback: stage channel");
        self._videoDecoderFallbackSuppressed = true;
      }
    } else {
      const found = codecs.filter((type) => "video" === type.type);
      const mapped = found.map((name) => name.name);
      const logger = self.logger;
      const _HermesInternal = HermesInternal;
      logger.info(
        "The originally selected video decoder is not working, fallback to the other available decoders: " +
          mapped.join(","),
      );
      const obj = { codecs };
      socket.updateSession(obj);
    }
  });
  connectResult.on(require("BaseConnectionEvent").BaseConnectionEvent.VideoCodecError, (codecStandard) => {
    const obj = {
      videoCodec: codecStandard.codecStandard,
      errorMessage: codecStandard.message,
      mediaContext: self.context,
      mediaSessionId: null,
      streamKey: self.getMediaStreamKey(),
    };
    const _mediaSessionId = self._mediaSessionId;
    obj.mediaSessionId = _mediaSessionId;
    if ("encode" === codecStandard.mode) {
      const obj4 = { type: AVError.AVError.VIDEO_ENCODE_ERROR };
      const merged = Object.assign(obj);
      obj4.videoEncoder = codecStandard.implName;
      let obj5 = obj4;
    } else {
      obj5 = { type: AVError.AVError.VIDEO_DECODE_ERROR };
      const merged1 = Object.assign(obj);
      obj5.videoDecoder = codecStandard.implName;
    }
    AVError.reportAVError(obj5);
  });
  connectResult.on(require("BaseConnectionEvent").BaseConnectionEvent.Error, (error) => {
    if (socket === self._socket) {
      let preferredRegion = null;
      if (RTCRegionStore.shouldIncludePreferredRegion()) {
        preferredRegion = RTCRegionStore.getPreferredRegion();
      }
      const logger = self.logger;
      const _HermesInternal = HermesInternal;
      logger.error("Error occurred while connecting to RTC server: " + error);
      const obj5 = {};
      const merged = Object.assign(self._getAnalyticsProperties());
      ({ hostname: obj3.hostname, port: obj3.port, protocol: obj3.protocol } = self);
      obj5.error = error;
      obj5.cloudflare_best_region = preferredRegion;
      ({ _connectCount: obj3.connect_count, joinVoiceId: obj3.join_voice_id } = self);
      AnalyticsUtilsDefault.track(constants.VOICE_CONNECTION_FAILURE, obj5);
    }
  });
  connectResult.on(require("BaseConnectionEvent").BaseConnectionEvent.ConnectionStateChange, (arg0) => {
    const logger = self.logger;
    logger.info("RTC media connection state change: " + self.state + " => " + arg0);
    if (socket === self._socket) {
      state = self.state;
      if (constants7.DISCONNECTED === arg0) {
        self.setState(constants3.RTC_DISCONNECTED);
      } else if (constants7.CONNECTING === arg0) {
        self.setState(constants3.RTC_CONNECTING);
      } else if (constants7.CONNECTED === arg0) {
        self.setState(constants3.RTC_CONNECTED);
      } else if (constants7.NO_ROUTE === arg0) {
        self.setState(constants3.NO_ROUTE);
      } else if (constants7.ICE_CHECKING === arg0) {
        self.setState(constants3.ICE_CHECKING);
      } else if (constants7.DTLS_CONNECTING === arg0) {
        self.setState(constants3.DTLS_CONNECTING);
      }
      if (state === constants3.RTC_CONNECTING) {
        if (self.state === constants3.RTC_DISCONNECTED) {
          self.reconnect();
        }
        if (self.state === constants3.RTC_CONNECTED) {
          const _localMediaSinkWantsManager = self._localMediaSinkWantsManager;
          if (_localMediaSinkWantsManager != null) {
            _localMediaSinkWantsManager.setConnection(c3);
          }
          const _goLiveQualityManager = self._goLiveQualityManager;
          if (_goLiveQualityManager != null) {
            _goLiveQualityManager.update();
          }
          self._connectCompletedTime = TimeUtils.now();
          self._sfuFragmentStartTime = self._connectCompletedTime;
          self._hasEverConnected = true;
          self._connecting = false;
          self._encountered_socket_failure = false;
          const result = self._trackVoiceConnectionSuccess(c3);
        } else if (state === constants3.RTC_CONNECTED) {
          const stateHistory = self.stateHistory;
          stateHistory.reset(self.state);
        }
      }
      if (self.state === constants3.NO_ROUTE) {
        if (0 === self._backoff.fails) {
          self._handleNoRoute();
        }
        self._scheduleReconnect();
      }
    }
  });
  connectResult.on(require("BaseConnectionEvent").BaseConnectionEvent.SecureFramesUpdate, (_secureFramesState) => {
    self._secureFramesState = _secureFramesState;
    self.emit(RTCConnectionEvent.RTCConnectionEvent.SecureFramesUpdate);
  });
  const _handlePing = self._handlePing;
  connectResult.on(require("BaseConnectionEvent").BaseConnectionEvent.Ping, _handlePing.bind(self));
  const _handlePingTimeout = self._handlePingTimeout;
  connectResult.on(require("BaseConnectionEvent").BaseConnectionEvent.PingTimeout, _handlePingTimeout.bind(self));
  const _handleOutboundLossRate = self._handleOutboundLossRate;
  connectResult.on(
    require("BaseConnectionEvent").BaseConnectionEvent.OutboundLossRate,
    _handleOutboundLossRate.bind(self),
  );
  const _handleLocalVideoDisabled = self._handleLocalVideoDisabled;
  connectResult.on(
    require("BaseConnectionEvent").BaseConnectionEvent.LocalVideoDisabled,
    _handleLocalVideoDisabled.bind(self),
  );
  const obj9 = require("PremiumUtils");
  connectResult.on(require("BaseConnectionEvent").BaseConnectionEvent.Stats, require("RTCBandwidthMonitor").create());
  const _handleRemoteStreamsReady = self._handleRemoteStreamsReady;
  connectResult.on(
    require("BaseConnectionEvent").BaseConnectionEvent.RemoteStreamsReady,
    _handleRemoteStreamsReady.bind(self),
  );
  const handleUsersMerged = self.handleUsersMerged;
  connectResult.on(require("BaseConnectionEvent").BaseConnectionEvent.UsersMerged, handleUsersMerged.bind(self));
  connectResult.on(
    require("BaseConnectionEvent").BaseConnectionEvent.NoiseCancellationError,
    (_noiseCancellationError) => {
      self._noiseCancellationError = _noiseCancellationError;
    },
  );
  const _handleMLSFailure = self._handleMLSFailure;
  connectResult.on(require("BaseConnectionEvent").BaseConnectionEvent.MLSFailure, _handleMLSFailure.bind(self));
  const result7 = connectResult.setRemoteVideoSinkWants(self._remoteVideoSinkWants);
  const _daveKeyHolderLingerTracker = self._daveKeyHolderLingerTracker;
  _daveKeyHolderLingerTracker.reset();
  ({ _daveKeyHolderRoster, _updateDaveKeyHolders } = self);
  const result8 = _updateDaveKeyHolders(_daveKeyHolderRoster.reset());
  self._connection = connectResult;
  self._hasCodecs = false;
  self._mediaEngineConnectionId = connectResult.mediaEngineConnectionId;
  const tmp20Result2 = require("RTCBandwidthMonitor");
};
prototype["_handleSfuUpdate"] = function _handleSfuUpdate(arg0, primary) {
  const self = this;
  if (arg0 === this._socket) {
    primary = undefined;
    if (primary != null) {
      primary = primary.primary;
    }
    if (null != primary) {
      const obj = { address: null, port: null, modes: null, uniqueId: null };
      ({ ip: obj.address, port: obj.port, modes: obj.modes, unique_id } = primary);
      obj.uniqueId = unique_id;
      const _sfuEndpoint = self._sfuEndpoint;
      if (tmp13) {
        if (null != self._connection) {
          self._sfuEndpoint = obj;
          self.port = obj.port;
        }
      }
      let _sfuEndpointBeforeLoss = self._sfuEndpoint;
      if (_sfuEndpointBeforeLoss == null) {
        _sfuEndpointBeforeLoss = self._sfuEndpointBeforeLoss;
      }
      self._sfuEndpoint = obj;
      self.port = obj.port;
      const _connection2 = self._connection;
      if (null != _connection2) {
        if (null == self.protocol) {
          const logger7 = self.logger;
          logger7.info("Received sfu_update before media protocol was selected; endpoint cached.");
          self._sfuEndpointBeforeLoss = null;
          self._sfuEndpointLossAt = null;
        } else if ("udp" !== self.protocol) {
          const logger6 = self.logger;
          const _HermesInternal2 = HermesInternal;
          logger6.warn("Ignoring sfu_update for non-UDP protocol: " + self.protocol);
          self._sfuEndpointBeforeLoss = null;
          self._sfuEndpointLossAt = null;
        } else {
          const logger9 = self.logger;
          const _HermesInternal3 = HermesInternal;
          logger9.info("Retargeting SFU endpoint to " + obj.address + ":" + obj.port);
          const nowResult = TimeUtils.now();
          let num2 = 0;
          if (null != self._sfuEndpointLossAt) {
            num2 = nowResult - self._sfuEndpointLossAt;
          }
          ({ _sfuEndpointLossAt, _endSfuMigrationFragment } = self);
          if (_sfuEndpointLossAt == null) {
            _sfuEndpointLossAt = nowResult;
          }
          ({ address: obj2.address, port: obj2.port } = obj);
          const result = _endSfuMigrationFragment(_sfuEndpointBeforeLoss, _sfuEndpointLossAt);
          _connection2.setUdpEndpoint({ address: null, port: null });
          if (result) {
            const result1 = self._startSfuMigrationFragment(nowResult, num2);
          }
          self._sfuEndpointBeforeLoss = null;
          self._sfuEndpointLossAt = null;
          const obj4 = { address: null, port: null };
        }
      } else {
        const _readyData = self._readyData;
        if (null != _readyData) {
          if (_readyData.socket === arg0) {
            const result2 = self._connectMediaEngineWithEndpoint(obj, _readyData);
          } else {
            const logger5 = self.logger;
            logger5.warn("sfu_update socket does not match READY socket.");
          }
        } else {
          const logger4 = self.logger;
          logger4.warn("Received unexpected SFU_UPDATE before READY.");
        }
      }
      tmp13 = null != _sfuEndpoint && _sfuEndpoint.address === obj.address && _sfuEndpoint.port === obj.port;
    } else {
      const logger8 = self.logger;
      logger8.info("Clearing SFU endpoint.");
      if (null != self._sfuEndpoint) {
        self._sfuEndpointBeforeLoss = self._sfuEndpoint;
        let tmp5 = null != self._connection;
        if (tmp5) {
          tmp5 = "udp" === self.protocol;
        }
        if (tmp5) {
          tmp5 = 0 !== self._sfuFragmentStartTime;
        }
        if (tmp5) {
          tmp5 = null == self._sfuEndpointLossAt;
        }
        if (tmp5) {
          const result3 = self._freezeSfuFragmentAtEndpointLoss();
        }
      }
      self._sfuEndpoint = null;
      self.port = null;
      const _connection = self._connection;
      if (null == _connection) {
        self.setState(constants3.AWAITING_ENDPOINT);
      } else if (null == self.protocol) {
        const logger3 = self.logger;
        logger3.info("Received sfu_update before media protocol was selected; endpoint clear cached.");
      } else if ("udp" !== self.protocol) {
        const logger2 = self.logger;
        const _HermesInternal = HermesInternal;
        logger2.warn("Ignoring sfu_update for non-UDP protocol: " + self.protocol);
      } else {
        _connection.setUdpEndpoint(null);
      }
    }
  } else {
    const logger = self.logger;
    logger.warn("Received sfu_update from stale socket.");
  }
};
prototype["_shouldDropMediaEventForUser"] = function _shouldDropMediaEventForUser(userId, SPEAKING) {
  const self = this;
  const _userIds = this._userIds;
  const hasItem = _userIds.has(userId);
  let flag = !hasItem;
  if (!hasItem) {
    flag = false === self._latchIsStageChannel();
  }
  if (flag) {
    const logger = self.logger;
    const _HermesInternal = HermesInternal;
    logger.warn("Dropping " + SPEAKING + " for user " + userId + " before CLIENTS_CONNECT.");
    flag = true;
  }
  return flag;
};
prototype["_handleSpeaking"] = function _handleSpeaking(arg0, userId, audioSSRC, arg3) {
  const self = this;
  if (!this._shouldDropMediaEventForUser(userId, "SPEAKING")) {
    const _connection = self._connection;
    if (tmp2) {
      if (arg3 !== constants9.NONE) {
        const user = _connection.createUser(userId, audioSSRC);
      }
      const _localMediaSinkWantsManager = self._localMediaSinkWantsManager;
      if (_localMediaSinkWantsManager != null) {
        _localMediaSinkWantsManager.setAudioSSRC(userId, audioSSRC);
      }
      const _spatialAudioSessionStats = self._spatialAudioSessionStats;
      if (_spatialAudioSessionStats != null) {
        const result = _spatialAudioSessionStats.setRemoteAudioSourceCount(self._getRemoteAudioSourceCount());
      }
    }
    tmp2 = null != _connection && self.userId !== userId;
  }
};
prototype["handleFlags"] = function handleFlags(arg0, arg1) {
  this.emit(RTCConnectionEvent.RTCConnectionEvent.Flags, arg0, arg1);
};
prototype["handlePlatform"] = function handlePlatform(arg0, arg1) {
  this.emit(RTCConnectionEvent.RTCConnectionEvent.Platform, arg0, arg1, this.channelId);
};
prototype["handleUsersMerged"] = function handleUsersMerged(arr) {
  this.emit(
    RTCConnectionEvent.RTCConnectionEvent.UsersMerged,
    arr.map((id) => id.id),
    this.context,
  );
};
prototype["getOrCreateVideoQuality"] = function getOrCreateVideoQuality() {
  const self = this;
  if (null != this._connection) {
    if (null == self._videoQuality) {
      const videoQuality = new VideoQuality.VideoQuality(self._connection);
      self._videoQuality = videoQuality;
      const _videoQuality2 = self._videoQuality;
      let result = _videoQuality2.updateCallUserIdsCount(self._userIds.size);
      const _videoQuality3 = self._videoQuality;
      _videoQuality3.start();
      const result1 = self._restartFragmentAnalytics();
      const defaultConfig = VideoHealthManager.VideoHealthManager.defaultConfig;
      ({ windowLength, allowedPoorFpsRatio, fpsThreshold, backoffTimeSec } = defaultConfig);
      if (defaultConfig.featureEnabled) {
        if (null == self._videoHealthManager) {
          const videoHealthManager = new VideoHealthManager.VideoHealthManager(
            windowLength,
            allowedPoorFpsRatio,
            fpsThreshold,
            backoffTimeSec,
          );
          self._videoHealthManager = videoHealthManager;
        }
        if (null != self._localMediaSinkWantsManager) {
          self._localMediaSinkWantsManager.videoHealthManager = self._videoHealthManager;
        }
        const _videoQuality = self._videoQuality;
        _videoQuality.on(VideoQuality.VideoQualityEvent.FpsUpdate, (arg0, arg1, arg2) => {
          const _localMediaSinkWantsManager = self._localMediaSinkWantsManager;
          let result;
          if (_localMediaSinkWantsManager != null) {
            result = _localMediaSinkWantsManager.shouldReceiveFromUser(arg0);
          }
          if (result) {
            const _videoHealthManager = self._videoHealthManager;
            if (_videoHealthManager != null) {
              _videoHealthManager.updateFps(arg0, arg1, arg2);
            }
          }
        });
      }
    }
  }
  return self._videoQuality;
};
prototype["_handleVideoStreamId"] = function _handleVideoStreamId(arg0) {
  const self = this;
  ({ userId, streamId, videoSsrc, videoStreamParameters } = arg0);
  this.emit(
    RTCConnectionEvent.RTCConnectionEvent.Video,
    this.guildId,
    this.channelId,
    userId,
    streamId,
    this.streamServerId,
  );
  if (tmp2) {
    const logger = self.logger;
    logger.error("_handleVideoStreamId: Unable to create videoQuality.");
  }
  if (tmp4) {
    const item = videoStreamParameters.forEach((ssrc) => {
      let num = ssrc.ssrc;
      if (num == null) {
        num = 0;
      }
      let tmp = num > 0;
      if (tmp) {
        tmp = true === ssrc.active;
      }
      if (tmp) {
        const _videoQuality = self._videoQuality;
        if (_videoQuality != null) {
          _videoQuality.setOutboundSsrc(num);
        }
      }
    });
  }
  if (self.userId !== userId) {
    let tmp7 = !tmp6;
    if (0 === videoSsrc && null === streamId) {
      let _videoQuality = self._videoQuality;
      let hasItem;
      if (_videoQuality != null) {
        const inboundParticipants = _videoQuality.getInboundParticipants();
        hasItem = inboundParticipants.includes(userId);
      }
      tmp7 = hasItem;
    }
    if (tmp7) {
      const _videoQuality2 = self._videoQuality;
      if (_videoQuality2 != null) {
        _videoQuality2.setInboundUser(userId, videoSsrc);
      }
      const _videoHealthManager = self._videoHealthManager;
      if (_videoHealthManager != null) {
        const user = _videoHealthManager.createUser(userId);
      }
    }
  }
  if (tmp11) {
    if (null != self._localMediaSinkWantsManager) {
      const _localMediaSinkWantsManager = self._localMediaSinkWantsManager;
      _localMediaSinkWantsManager.setStreamId(userId, streamId);
    } else {
      let tmp12 = null != self._goLiveQualityManager;
      if (tmp12) {
        const _goLiveQualityManager = self._goLiveQualityManager;
        tmp12 = _goLiveQualityManager.getUserID() === userId;
      }
      if (tmp12) {
        const _goLiveQualityManager2 = self._goLiveQualityManager;
        if (_goLiveQualityManager2 != null) {
          _goLiveQualityManager2.setStreamId(streamId);
        }
      }
    }
  }
};
prototype["_handleLocalVideoDisabled"] = function _handleLocalVideoDisabled(item10064, arg1) {
  const self = this;
  if (this.userId !== item10064) {
    const orCreateVideoQuality = self.getOrCreateVideoQuality();
    if (null == orCreateVideoQuality) {
      const logger = self.logger;
      logger.error("_handleLocalVideoDisabled: Unable to create videoQuality.");
    } else {
      orCreateVideoQuality.setUserVideoDisabled(item10064, arg1);
    }
  }
};
prototype["_handleRemoteStreamsReady"] = function _handleRemoteStreamsReady(number_of_users) {
  const diff = TimeUtils.now() - this._connectStartTime;
  const obj3 = {};
  const merged = Object.assign(this._getAnalyticsProperties());
  obj3.number_of_users = number_of_users;
  obj3.duration_ms = diff;
  AnalyticsUtilsDefault.track(constants.VOICE_CONNECTION_REMOTE_STREAMS_CREATED, obj3);
};
prototype["_handleVideo"] = function _handleVideo(arg0, userId, audioSSRC, ssrc, arr) {
  const self = this;
  closure_1 = userId;
  closure_0 = ssrc;
  if (MediaEngineStore.supports(constants5.VIDEO)) {
    if (!self._shouldDropMediaEventForUser(userId, "VIDEO")) {
      if (null != self._connection) {
        if (self.userId !== userId) {
          if (null != self._localMediaSinkWantsManager) {
            const _localMediaSinkWantsManager = self._localMediaSinkWantsManager;
            _localMediaSinkWantsManager.setAudioSSRC(userId, audioSSRC);
            const _spatialAudioSessionStats = self._spatialAudioSessionStats;
            if (_spatialAudioSessionStats != null) {
              const result = _spatialAudioSessionStats.setRemoteAudioSourceCount(self._getRemoteAudioSourceCount());
            }
            const mapped = arr.map((rid) => ({
              type: constants8.VIDEO,
              rid: rid.rid,
              ssrc: rid.ssrc,
              rtxSsrc: rid.rtxSsrc,
              quality: rid.quality,
              active: closure_0 > 0,
            }));
            if (0 === mapped.length) {
              const obj2 = {
                type: constants8.VIDEO,
                rid: "100",
                ssrc,
                rtxSsrc: ssrc + 1,
                quality: 100,
                active: ssrc > 0,
              };
              arr = mapped.push(obj2);
            }
            const _localMediaSinkWantsManager2 = self._localMediaSinkWantsManager;
            _localMediaSinkWantsManager2.setVideoSSRCs(userId, mapped);
          } else {
            items = [];
            const iter = arr[Symbol.iterator]();
            const nextResult = iter.next();
            while (iter !== undefined) {
              let tmp5 = nextResult;
              let tmp6 = null != nextResult.ssrc;
              if (tmp6) {
                tmp6 = null != tmp5.quality;
              }
              if (tmp6) {
                let obj = { ssrc: null, quality: null, active: null };
                ({ ssrc: obj.ssrc, quality: obj.quality, active } = tmp5);
                if (active == null) {
                  active = true;
                }
                obj.active = active;
                let arr2 = items.push(obj);
              }
              continue;
            }
            const _goLiveQualityManager = self._goLiveQualityManager;
            if (_goLiveQualityManager != null) {
              _goLiveQualityManager.setUserID(userId);
            }
            const _goLiveQualityManager2 = self._goLiveQualityManager;
            if (_goLiveQualityManager2 != null) {
              const result1 = _goLiveQualityManager2.updateAudioAndVideoStreamInfo(audioSSRC, items);
            }
          }
          if (arr != null) {
            const item = arr.forEach((quality) => {
              if (100 === quality.quality) {
                self.emit(
                  RTCConnectionEvent.RTCConnectionEvent.VideoSourceQualityChanged,
                  self.guildId,
                  self.channelId,
                  closure_1,
                  quality.maxResolution,
                  quality.maxFrameRate,
                  self.context,
                );
              }
            });
          }
        }
      }
    }
  }
};
prototype["_handleControlPing"] = function _handleControlPing(value) {
  const self = this;
  const _daveKeyHolderLingerTracker = this._daveKeyHolderLingerTracker;
  _daveKeyHolderLingerTracker.heartbeat(value);
  if (!MediaEngineStore.supports(constants5.NATIVE_PING)) {
    self._handlePing(value);
  }
};
prototype["_handlePing"] = function _handlePing(value) {
  let length;
  if (undefined !== value) {
    const self = this;
    const _pings = this._pings;
    const obj = { time: null, value: null };
    const _Date = Date;
    obj.time = Date.now();
    obj.value = value;
    _pings.push(obj);
    if (this._pings.length >= 200) {
      do {
        let _pings1 = self._pings;
        let arr2 = _pings1.shift();
        length = self._pings.length;
      } while (length >= 200);
    }
    if (value > 500) {
      self._pingBadCount = self._pingBadCount + 1;
    }
    self.emit(RTCConnectionEvent.RTCConnectionEvent.Ping, self._pings, self.quality);
  }
};
prototype["_handlePingTimeout"] = function _handlePingTimeout(arg0, value) {
  const self = this;
  const _pingTimeouts = this._pingTimeouts;
  _pingTimeouts.push(arg0);
  let tmp2 = length >= 3;
  if (tmp2) {
    tmp2 = self._pingTimeouts[length - 1] === self._pingTimeouts[length - 2] + 1;
  }
  if (tmp2) {
    tmp2 = self._pingTimeouts[length - 2] === self._pingTimeouts[length - 3] + 1;
  }
  if (tmp2) {
    self._handlePing(value);
  }
};
prototype["_handleOutboundLossRate"] = function _handleOutboundLossRate(_outboundLossRate) {
  this._outboundLossRate = _outboundLossRate;
  this.emit(RTCConnectionEvent.RTCConnectionEvent.OutboundLossRate, _outboundLossRate);
};
prototype["_getAnalyticsProperties"] = function _getAnalyticsProperties() {
  const self = this;
  const channel = ChannelStore.getChannel(this.channelId);
  let type;
  if (channel != null) {
    type = channel.type;
  }
  return {
    guild_id: self.guildId,
    channel_id: self.channelId,
    channel_type: type,
    rtc_connection_id: self.getRTCConnectionId(),
    context: self.context,
    voice_backend_version: self.voiceVersion,
    rtc_worker_backend_version: self.rtcWorkerVersion,
  };
};
prototype["_handleClientConnect"] = function _handleClientConnect(arr) {
  const self = this;
  const found = arr.filter((item) => item !== self.userId);
  const item = found.forEach((item) => {
    const _userIds = self._userIds;
    _userIds.add(item);
    const _connection = self._connection;
    if (_connection != null) {
      const user = _connection.createUser(item, 0);
    }
  });
  this.emit(RTCConnectionEvent.RTCConnectionEvent.ClientConnect, found);
  const result = this._updateDaveRtcMembers();
  const _videoQuality = this._videoQuality;
  if (_videoQuality != null) {
    const result1 = _videoQuality.updateCallUserIdsCount(self._userIds.size);
  }
  const _localMediaSinkWantsManager = self._localMediaSinkWantsManager;
  if (_localMediaSinkWantsManager != null) {
    _localMediaSinkWantsManager.updateCallUserIds(self._userIds);
  }
};
prototype["_handleClientDisconnect"] = function _handleClientDisconnect(sender_user_id) {
  const self = this;
  ({ _videoQuality, _sfuVideoEventsAtLoss } = this);
  if (null != _videoQuality) {
    if (null != _sfuVideoEventsAtLoss) {
      if (self.context === constants6.DEFAULT) {
        const receivers = _sfuVideoEventsAtLoss.receivers;
        value = receivers.get(sender_user_id);
        if (null != value) {
          const receivers2 = _sfuVideoEventsAtLoss.receivers;
          receivers2.delete(sender_user_id);
          const obj2 = {};
          const merged = Object.assign(value);
          obj2.reason = "User disconnected";
          ({ _sfuEndpoint: _sfuEndpoint2, _getSfuFragmentAnalyticsProperties: _getSfuFragmentAnalyticsProperties2 } =
            self);
          if (_sfuEndpoint2 == null) {
            _sfuEndpoint2 = self._sfuEndpointBeforeLoss;
          }
          const obj4 = { sfuMigration: false, sfuEndpoint: _sfuEndpoint2 };
          const merged1 = Object.assign(_getSfuFragmentAnalyticsProperties2(obj4));
          AnalyticsUtilsDefault.track(constants.VIDEO_STREAM_ENDED, obj2);
          _videoQuality.destroyUser(sender_user_id);
          const _videoHealthManager2 = self._videoHealthManager;
          if (_videoHealthManager2 != null) {
            _videoHealthManager2.deleteUser(sender_user_id);
          }
        }
      }
      const _voiceQuality = self._voiceQuality;
      if (null != _voiceQuality) {
        _voiceQuality.markUserDisconnected(sender_user_id);
      }
      const _connection = self._connection;
      if (null != _connection) {
        _connection.destroyUser(sender_user_id);
      }
      const _localMediaSinkWantsManager = self._localMediaSinkWantsManager;
      if (_localMediaSinkWantsManager != null) {
        _localMediaSinkWantsManager.destroyUser(sender_user_id);
      }
      const _userIds = self._userIds;
      _userIds.delete(sender_user_id);
      self.emit(RTCConnectionEvent.RTCConnectionEvent.ClientDisconnect, sender_user_id);
      const _localMediaSinkWantsManager2 = self._localMediaSinkWantsManager;
      if (_localMediaSinkWantsManager2 != null) {
        _localMediaSinkWantsManager2.updateCallUserIds(self._userIds);
      }
      const _videoQuality2 = self._videoQuality;
      if (_videoQuality2 != null) {
        const result = _videoQuality2.updateCallUserIdsCount(self._userIds.size);
      }
      const _daveJoinTimer = self._daveJoinTimer;
      _daveJoinTimer.clientDisconnected(self._userIds.size);
      const result1 = self._updateDaveRtcMembers();
      if (1 === self._userIds.size) {
        self._secureFramesLastBecameAloneTime = TimeUtils.now();
        const tmp31Result = TimeUtils;
      }
    }
  }
  if (null != _videoQuality) {
    if (self.context === constants6.DEFAULT) {
      const inboundStats = _videoQuality.getInboundStats(sender_user_id);
      let tmp2 = null != inboundStats;
      if (tmp2) {
        let num;
        if (inboundStats != null) {
          num = inboundStats.num_frames;
        }
        if (num == null) {
          num = 0;
        }
        tmp2 = num > 0;
      }
      if (tmp2) {
        const obj5 = {};
        const merged2 = Object.assign(self._getAnalyticsProperties());
        const obj = AnalyticsUtilsDefault;
        obj5.app_hardware_acceleration_enabled = CrossPlatformNativeUtilsDefault.getAppHardwareAccelerationEnabled();
        obj5.media_session_id = self.getMediaSessionId();
        obj5.sender_user_id = sender_user_id;
        obj5.reason = "User disconnected";
        obj5.participant_type = "receiver";
        obj5.guild_region = RTCRegionStore.getRegion(self.hostname);
        obj5.hostname = self.hostname;
        obj5.hardware_enabled = MediaEngineStore.getHardwareEncoding();
        const merged3 = Object.assign(inboundStats);
        const merged4 = Object.assign(_videoQuality.getNetworkStats());
        const merged5 = Object.assign(_videoQuality.getCodecUsageStats("receiver", sender_user_id));
        ({ _sfuEndpoint, _getSfuFragmentAnalyticsProperties } = self);
        if (_sfuEndpoint == null) {
          _sfuEndpoint = self._sfuEndpointBeforeLoss;
        }
        const obj6 = { sfuMigration: false, sfuEndpoint: _sfuEndpoint };
        const merged6 = Object.assign(_getSfuFragmentAnalyticsProperties(obj6));
        obj.track(constants.VIDEO_STREAM_ENDED, obj5);
        _videoQuality.destroyUser(sender_user_id);
        const _videoHealthManager = self._videoHealthManager;
        if (_videoHealthManager != null) {
          _videoHealthManager.deleteUser(sender_user_id);
        }
      }
    }
  }
};
prototype["_handleCodecs"] = function _handleCodecs(OPUS, H264) {
  const self = this;
  const _connection = this._connection;
  if (null != _connection) {
    if (null != self.protocol) {
      if (null == OPUS) {
        OPUS = closure_1_29.OPUS;
      }
      if (null == H264) {
        H264 = closure_1_29.H264;
      }
      _connection.setCodecs(OPUS, H264, self.context);
      self._hasCodecs = true;
      const result = self._trackVoiceConnectionSuccess(_connection);
    }
  }
  const logger = self.logger;
  logger.warn("Cannot set codecs on connection with protocol:", self.protocol);
};
prototype["_trackVoiceConnectionSuccess"] = function _trackVoiceConnectionSuccess(_connection) {
  const self = this;
  if (!this._voiceConnectionSuccessTracked) {
    if (self.state === constants3.RTC_CONNECTED) {
      if (self._hasCodecs) {
        self._voiceConnectionSuccessTracked = true;
        let preferredRegion = null;
        if (RTCRegionStore.shouldIncludePreferredRegion()) {
          preferredRegion = RTCRegionStore.getPreferredRegion();
        }
        let guild = null;
        if (null != self.guildId) {
          guild = GuildStore.getGuild(self.guildId);
        }
        let tmp7 = tmp6;
        if (1 === self._connectCount) {
          tmp7 = self.context === constants6.DEFAULT;
        }
        if (tmp7) {
          tmp7 = null != self.joinVoiceId;
        }
        if (tmp7) {
          tmp7 = self.joinVoiceId !== joinVoiceId;
        }
        if (tmp7) {
          let afkChannelId;
          if (guild != null) {
            afkChannelId = guild.afkChannelId;
          }
          tmp7 = afkChannelId !== self.channelId;
        }
        if (tmp7) {
          joinVoiceId = self.joinVoiceId;
          QualtricsActionCreators.fireSurveyAction(SurveyActionTypes.SurveyActionTypes.VOICE_CONNECTED);
        }
        const settings = MediaEngineStore.getSettings();
        const result = self._getAnalyticsProperties();
        const transportInfo = _connection.transportInfo;
        let address;
        if (transportInfo != null) {
          address = transportInfo.address;
        }
        let tmp18;
        if (null != address) {
          if ("" !== address) {
            let str3 = "ipv6";
            if (!address.includes(":")) {
              let str5;
              if (address.includes(".")) {
                str5 = "ipv4";
              }
              str3 = str5;
            }
            tmp18 = str3;
          }
        }
        const obj7 = {};
        const merged = Object.assign(result);
        ({ hostname: obj5.hostname, port: obj5.port, protocol: obj5.protocol } = self);
        obj7.address_family = tmp18;
        obj7.cloudflare_best_region = preferredRegion;
        const obj4 = AnalyticsUtilsDefault;
        obj7.connect_time = TimeUtils.now() - (1 === self._connectCount ? self._createdTime : self._connectStartTime);
        obj7.connect_count = self._connectCount;
        const mediaEngine = MediaEngineStore.getMediaEngine();
        obj7.audio_subsystem = mediaEngine.getAudioSubsystem();
        const mediaEngine1 = MediaEngineStore.getMediaEngine();
        obj7.audio_layer = mediaEngine1.getAudioLayer();
        obj7.automatic_audio_subsystem = settings.automaticAudioSubsystem;
        obj7.media_session_id = self.getMediaSessionId();
        obj7.participant_type = self.getVoiceParticipantType();
        obj7.join_voice_id = self.joinVoiceId;
        const mediaEngine2 = MediaEngineStore.getMediaEngine();
        let tmp27 = mediaEngine2.getVideoInputDeviceId() !== closure_1_32;
        if (tmp27) {
          tmp27 = _connection.context === constants6.DEFAULT;
        }
        obj7.is_camera_enabled = tmp27;
        obj7.video_supported = MediaEngineStore.supports(constants5.VIDEO);
        const stateHistory = self.stateHistory;
        const merged1 = Object.assign(stateHistory.getVoiceConnectionSuccessStats());
        obj4.track(constants.VOICE_CONNECTION_SUCCESS, obj7);
        const _performance = performance;
        const nowResult = performance.now();
        const obj8 = {
          rtc_connection_id: result.rtc_connection_id,
          hostname: self.hostname,
          address_family: tmp18,
          time_1_creation_to_connect: self._connectStartTime - self._createdTime,
          time_2_media_engine_connect: self._mediaEngineConnectDuration,
          time_3_media_engine_create_native_connection: null,
          time_4_media_engine_connect_to_socket: null,
          time_5_scheduling_connected_callback: null,
          time_6_state_connected_to_end_measure: null,
          connect_count: null,
          rtc_connecting_native_connect: null,
          rtc_connecting_native_codecs: null,
          rtc_connecting_native_crypto_modes: null,
          select_protocol_duration_ms: null,
        };
        const transportInfo2 = _connection.transportInfo;
        let createConnectionTime;
        if (transportInfo2 != null) {
          createConnectionTime = transportInfo2.createConnectionTime;
        }
        obj8.time_3_media_engine_create_native_connection = createConnectionTime;
        const transportInfo3 = _connection.transportInfo;
        let connectTime;
        if (transportInfo3 != null) {
          connectTime = transportInfo3.connectTime;
        }
        obj8.time_4_media_engine_connect_to_socket = connectTime;
        ({ onConnectCallbackAt, transportInfo: transportInfo4 } = _connection);
        let diff = null;
        if (null != onConnectCallbackAt) {
          diff = null;
          if (null != connectCallbackScheduledMs) {
            diff = onConnectCallbackAt - connectCallbackScheduledMs;
          }
        }
        obj8.time_5_scheduling_connected_callback = diff;
        let diff1 = null;
        if (null != nowResult) {
          diff1 = null;
          if (null != onConnectCallbackAt2) {
            diff1 = nowResult - onConnectCallbackAt2;
          }
        }
        obj8.time_6_state_connected_to_end_measure = diff1;
        obj8.connect_count = self._connectCount;
        ({ onConnectCallbackAt: onConnectCallbackAt3, beginInitializeAt } = _connection);
        let diff2 = null;
        if (null != onConnectCallbackAt3) {
          diff2 = null;
          if (null != beginInitializeAt) {
            diff2 = onConnectCallbackAt3 - beginInitializeAt;
          }
        }
        obj8.rtc_connecting_native_connect = diff2;
        ({ onVideoCodecsCallbackAt, onConnectCallbackAt: onConnectCallbackAt4 } = _connection);
        let diff3 = null;
        if (null != onVideoCodecsCallbackAt) {
          diff3 = null;
          if (null != onConnectCallbackAt4) {
            diff3 = onVideoCodecsCallbackAt - onConnectCallbackAt4;
          }
        }
        obj8.rtc_connecting_native_codecs = diff3;
        ({ onEncryptionModesCallbackAt, onVideoCodecsCallbackAt: onVideoCodecsCallbackAt2 } = _connection);
        let diff4 = null;
        if (null != onEncryptionModesCallbackAt) {
          diff4 = null;
          if (null != onVideoCodecsCallbackAt2) {
            diff4 = onEncryptionModesCallbackAt - onVideoCodecsCallbackAt2;
          }
        }
        obj8.rtc_connecting_native_crypto_modes = diff4;
        ({ _selectProtocolAckAt, _selectProtocolSentAt } = self);
        let diff5 = null;
        if (null != _selectProtocolAckAt) {
          diff5 = null;
          if (null != _selectProtocolSentAt) {
            diff5 = _selectProtocolAckAt - _selectProtocolSentAt;
          }
        }
        obj8.select_protocol_duration_ms = diff5;
        AnalyticsUtilsDefault.track(constants.VOICE_CONNECTION_TTC_COLLECTED, obj8);
        const tmp19Result = AnalyticsUtilsDefault;
      }
    }
  }
};
prototype["_handleSDP"] = function _handleSDP(arg0) {
  const self = this;
  const _connection = this._connection;
  if (null != _connection) {
    if (null != self.protocol) {
      _connection.setSDP(arg0);
    }
  }
  const logger = self.logger;
  logger.warn("Cannot set SDP on connection with protocol:", self.protocol);
};
prototype["_handleMediaSessionId"] = function _handleMediaSessionId(_mediaSessionId) {
  const self = this;
  this._mediaSessionId = _mediaSessionId;
  const logger = this.logger;
  logger.info("Setting media-session-id: " + _mediaSessionId + " for rtc-connection-id: " + this.getRTCConnectionId());
  if (this.shouldReport()) {
    const _connection = self._connection;
    if (null != _connection) {
      const result = _connection.setAudioLatencyMeasurement(true);
    }
  }
  const rawThermalState = ThermalUtilsDefault.getRawThermalState();
  const obj3 = {};
  const merged = Object.assign(self._getAnalyticsProperties());
  obj3.media_session_id = self.getMediaSessionId();
  obj3.parent_media_session_id = self.parentMediaSessionId;
  obj3.raw_thermal_state = rawThermalState;
  AnalyticsUtilsDefault.track(constants.MEDIA_SESSION_JOINED, obj3);
  const obj4 = DispatcherDefault;
  obj4.dispatch({ type: "MEDIA_SESSION_JOINED", mediaSessionId: self.getMediaSessionId(), context: self.context });
};
prototype["_handleMediaSinkWants"] = function _handleMediaSinkWants(_remoteVideoSinkWants) {
  ({ _connection, logger } = this);
  logger.info("Remote media sink wants: " + JSON.stringify(_remoteVideoSinkWants));
  this._remoteVideoSinkWants = _remoteVideoSinkWants;
  DispatcherDefault.dispatch({
    type: "RTC_CONNECTION_REMOTE_VIDEO_SINK_WANTS",
    context: this.context,
    wants: _remoteVideoSinkWants,
    channelId: this.channelId,
    guildId: this.guildId,
    userId: this.userId,
  });
  if (_connection != null) {
    const result = _connection.setRemoteVideoSinkWants(_remoteVideoSinkWants);
  }
};
prototype["_handleCodeVersion"] = function _handleCodeVersion(voiceVersion, rtcWorkerVersion) {
  this.voiceVersion = voiceVersion;
  this.rtcWorkerVersion = rtcWorkerVersion;
};
prototype["_handleKeyframeInterval"] = function _handleKeyframeInterval(keyframeInterval) {
  const self = this;
  const _connection = this._connection;
  if (null != _connection) {
    if (null != self.protocol) {
      _connection.setKeyframeInterval(keyframeInterval);
    }
  }
  const logger = self.logger;
  logger.warn("Cannot set keyframe interval on connection with protocol:", self.protocol);
};
prototype["_handleBandwidthEstimationExperiment"] = function _handleBandwidthEstimationExperiment(
  _bandwidthEstimationExperiment,
) {
  this._bandwidthEstimationExperiment = _bandwidthEstimationExperiment;
  const mediaEngineExperiments =
    BandwidthEstimationExperimentDefault.getMediaEngineExperiments(_bandwidthEstimationExperiment);
  let tmp = null !== mediaEngineExperiments;
  if (tmp) {
    tmp = 0 !== mediaEngineExperiments.length;
  }
  if (tmp) {
    const _connection = this._connection;
    if (_connection != null) {
      const result = _connection.setBandwidthEstimationExperiments(mediaEngineExperiments);
    }
  }
};
prototype["_trackSecureFrameTransition"] = function _trackSecureFrameTransition(transition_id, arg1) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  const self = this;
  const _secureFramesTransitionStates = this._secureFramesTransitionStates;
  value = _secureFramesTransitionStates.get(transition_id);
  if (null != value) {
    const _secureFramesTransitionStates2 = self._secureFramesTransitionStates;
    _secureFramesTransitionStates2.delete(transition_id);
    const _daveJoinTimer = self._daveJoinTimer;
    const reportResult = _daveJoinTimer.report(transition_id);
    const obj4 = {};
    const merged = Object.assign(self._getAnalyticsProperties());
    obj4.media_session_id = self.getMediaSessionId();
    ({ parentMediaSessionId: obj2.parent_media_session_id, userId: obj2.sender_user_id } = self);
    obj4.transition_id = transition_id;
    ({ protocolVersion: obj2.protocol_version, initReceivedTime } = value);
    const _connectStartTime = self._connectStartTime;
    let diff;
    if (null != initReceivedTime) {
      if (null != _connectStartTime) {
        diff = initReceivedTime - _connectStartTime;
      }
    }
    obj4.start_to_init_duration = diff;
    ({ initFinishedTime, initReceivedTime: initReceivedTime2 } = value);
    let diff1;
    if (null != initFinishedTime) {
      if (null != initReceivedTime2) {
        diff1 = initFinishedTime - initReceivedTime2;
      }
    }
    obj4.init_duration = diff1;
    ({ firstProposalsFinishedTime, firstProposalsReceivedTime } = value);
    let diff2;
    if (null != firstProposalsFinishedTime) {
      if (null != firstProposalsReceivedTime) {
        diff2 = firstProposalsFinishedTime - firstProposalsReceivedTime;
      }
    }
    obj4.first_proposals_duration = diff2;
    ({ lastProposalsFinishedTime, lastProposalsReceivedTime } = value);
    let diff3;
    if (null != lastProposalsFinishedTime) {
      if (null != lastProposalsReceivedTime) {
        diff3 = lastProposalsFinishedTime - lastProposalsReceivedTime;
      }
    }
    obj4.last_proposals_duration = diff3;
    ({
      lastProposalsReceivedTime: lastProposalsReceivedTime2,
      firstProposalsReceivedTime: firstProposalsReceivedTime2,
    } = value);
    let diff4;
    if (null != lastProposalsReceivedTime2) {
      if (null != firstProposalsReceivedTime2) {
        diff4 = lastProposalsReceivedTime2 - firstProposalsReceivedTime2;
      }
    }
    obj4.duration_between_proposals = diff4;
    ({
      totalProposalsSize: obj2.total_proposals_size,
      totalCommitWelcomeSize: obj2.total_commit_welcome_size,
      welcomeReceivedTime,
      initFinishedTime: initFinishedTime2,
    } = value);
    let diff5;
    if (null != welcomeReceivedTime) {
      if (null != initFinishedTime2) {
        diff5 = welcomeReceivedTime - initFinishedTime2;
      }
    }
    obj4.welcome_wait_duration = diff5;
    ({ welcomeFinishedTime, welcomeReceivedTime: welcomeReceivedTime2 } = value);
    let diff6;
    if (null != welcomeFinishedTime) {
      if (null != welcomeReceivedTime2) {
        diff6 = welcomeFinishedTime - welcomeReceivedTime2;
      }
    }
    obj4.welcome_duration = diff6;
    ({
      welcomeSize: obj2.welcome_size,
      welcomeError: obj2.welcome_error,
      commitReceivedTime,
      lastProposalsFinishedTime: lastProposalsFinishedTime2,
    } = value);
    let diff7;
    if (null != commitReceivedTime) {
      if (null != lastProposalsFinishedTime2) {
        diff7 = commitReceivedTime - lastProposalsFinishedTime2;
      }
    }
    obj4.commit_wait_duration = diff7;
    ({ commitFinishedTime, commitReceivedTime: commitReceivedTime2 } = value);
    let diff8;
    if (null != commitFinishedTime) {
      if (null != commitReceivedTime2) {
        diff8 = commitFinishedTime - commitReceivedTime2;
      }
    }
    obj4.commit_duration = diff8;
    ({ commitSize: obj2.commit_size, commitError: obj2.commit_error, prepareReceivedTime } = value);
    const _secureFramesLastBecameAloneTime = self._secureFramesLastBecameAloneTime;
    let diff9;
    if (null != prepareReceivedTime) {
      if (null != _secureFramesLastBecameAloneTime) {
        diff9 = prepareReceivedTime - _secureFramesLastBecameAloneTime;
      }
    }
    obj4.prepare_wait_duration = diff9;
    ({ prepareFinishedTime, prepareReceivedTime: prepareReceivedTime2 } = value);
    let diff10;
    if (null != prepareFinishedTime) {
      if (null != prepareReceivedTime2) {
        diff10 = prepareFinishedTime - prepareReceivedTime2;
      }
    }
    obj4.prepare_duration = diff10;
    ({ executeReceivedTime, readyTime } = value);
    let diff11;
    if (null != executeReceivedTime) {
      if (null != readyTime) {
        diff11 = executeReceivedTime - readyTime;
      }
    }
    obj4.execute_wait_duration = diff11;
    ({ executeFinishedTime, executeReceivedTime: executeReceivedTime2 } = value);
    let diff12;
    if (null != executeFinishedTime) {
      if (null != executeReceivedTime2) {
        diff12 = executeFinishedTime - executeReceivedTime2;
      }
    }
    obj4.execute_duration = diff12;
    obj4.execute_error = value.executeError;
    let executeBeforeCommit;
    if (null != value.commitReceivedTime) {
      executeBeforeCommit = value.executeBeforeCommit;
    }
    obj4.execute_before_commit = executeBeforeCommit;
    ({ executeAnswerDuration: obj2.execute_answer_duration, incomplete: obj2.incomplete } = value);
    obj4.active_transition_count = self._secureFramesTransitionStates.size;
    const obj = AnalyticsUtilsDefault;
    obj4.time_since_creation = TimeUtils.now() - value.creationTime;
    ({
      usersAdded: obj2.users_added_count,
      usersRemoved: obj2.users_removed_count,
      rosterSizeAfter: obj2.roster_size_after,
      executeFinishedTime: executeFinishedTime2,
      initReceivedTime: initReceivedTime3,
    } = value);
    let diff13;
    if (null != executeFinishedTime2) {
      if (null != initReceivedTime3) {
        diff13 = executeFinishedTime2 - initReceivedTime3;
      }
    }
    obj4.init_to_finish_duration = diff13;
    ({ aloneWaitDuration: obj2.alone_wait_duration, timeToDaveGroup: obj2.time_to_dave_group_excluding_wait } =
      reportResult);
    obj.track(constants.SECURE_FRAMES_TRANSITION, obj4);
  }
};
prototype["_trackRemainingSecureFrameTransitions"] = function _trackRemainingSecureFrameTransitions() {
  const self = this;
  const prop = this._secureFramesTransitionStates;
  const item = prop.forEach((item, index) => {
    item.incomplete = true;
    const result = self._trackSecureFrameTransition(index, true);
  });
};
prototype["_storeSecureFrameNextTransitionData"] = function _storeSecureFrameNextTransitionData(arg0) {
  const self = this;
  if (null == this._secureFramesNextTransitionState) {
    const obj = { creationTime: TimeUtils.now() };
    self._secureFramesNextTransitionState = obj;
  }
  const obj3 = {};
  const merged = Object.assign(self._secureFramesNextTransitionState);
  const merged1 = Object.assign(arg0);
  self._secureFramesNextTransitionState = obj3;
  return obj3;
};
prototype["_storeSecureFrameTransitionData"] = function _storeSecureFrameTransitionData(
  _secureFramesLastExecutedTransitionId,
  arg1,
) {
  const self = this;
  const _secureFramesTransitionStates = this._secureFramesTransitionStates;
  let result1 = _secureFramesTransitionStates.get(_secureFramesLastExecutedTransitionId);
  if (null == result1) {
    result1 = self._storeSecureFrameNextTransitionData({});
    self._secureFramesNextTransitionState = undefined;
  }
  const _secureFramesTransitionStates2 = self._secureFramesTransitionStates;
  const merged = Object.assign(result1);
  const merged1 = Object.assign(arg1);
  const result = _secureFramesTransitionStates2.set(_secureFramesLastExecutedTransitionId, {});
  self._secureFramesMaxConcurrentTransitions = Math.max(
    self._secureFramesMaxConcurrentTransitions,
    self._secureFramesTransitionStates.size,
  );
};
prototype["_handleSecureFramesInit"] = function _handleSecureFramesInit(v) {
  const self = this;
  const protocolVersion = v;
  const nowResult = require("TimeUtils").now();
  require = nowResult;
  this.recordEvent({ c: constants11.SECURE_FRAMES_INIT, v });
  if (this._ensureDaveProtocolVersionAllowed(require("DaveMessageValidator").DaveSignal.INIT, v)) {
    if (v > 0) {
      const logger = self.logger;
      const _HermesInternal = HermesInternal;
      logger.info("DAVE protocol init with protocol version: " + v);
      self._mlsInitReceivedTime = nowResult;
      const _connection2 = self._connection;
      if (_connection2 != null) {
        let result = _connection2.prepareSecureFramesEpoch("1", v, self.trueChannelId);
      }
      let result1 = self._startDaveRecipientTracking();
      let _daveRecipientTracker = self._daveRecipientTracker;
      _daveRecipientTracker.mlsInit();
      ({ _daveKeyHolderRoster: _daveKeyHolderRoster2, _updateDaveKeyHolders: _updateDaveKeyHolders2 } = self);
      let result2 = _updateDaveKeyHolders2(_daveKeyHolderRoster2.mlsReset());
      self._sendMLSKeyPackage();
      let obj3 = { initReceivedTime: nowResult, initFinishedTime: tmp(tmp2[21]).now(), protocolVersion: v };
      let result3 = self._storeSecureFrameNextTransitionData(obj3);
      const _daveJoinTimer = self._daveJoinTimer;
      _daveJoinTimer.start(self._userIds.size <= 1);
      let obj4 = { c: constants11.MLS_INIT };
      self.recordEvent(obj4);
      const tmpResult = tmp(tmp2[21]);
    } else {
      self._davePassthroughInit = true;
      ({ _daveKeyHolderRoster, _updateDaveKeyHolders } = self);
      let result4 = _updateDaveKeyHolders(_daveKeyHolderRoster.reset());
      let _connection = self._connection;
      if (_connection != null) {
        const result5 = _connection.prepareSecureFramesTransition(0, v, () => {
          const result = self._startDaveRecipientTracking();
          const _daveRecipientTracker = self._daveRecipientTracker;
          _daveRecipientTracker.transitionPrepared(0, protocolVersion);
          try {
            const _connection = self._connection;
            if (_connection != null) {
              const result1 = _connection.executeSecureFramesTransition(0);
            }
            let flag = false;
            const obj3 = {
              initReceivedTime: nowResult,
              initFinishedTime: TimeUtils.now(),
              protocolVersion,
              executeError: flag,
            };
            const result2 = self._storeSecureFrameTransitionData(0, obj3);
            const result3 = self._trackSecureFrameTransition(0);
            const result4 = self._trackRemainingSecureFrameTransitions();
          } catch (tmp6) {
            SentryUtilsDefault.captureException(tmp6);
            flag = true;
          }
        });
      }
    }
  }
  const obj = require("TimeUtils");
  let obj2 = { c: constants11.SECURE_FRAMES_INIT, v };
  tmp = require;
  tmp2 = self;
};
prototype["_getSecureFramesGroupMembers"] = function _getSecureFramesGroupMembers(memberIds) {
  memberIds = memberIds.memberIds;
  let mapped;
  if (memberIds != null) {
    mapped = memberIds.map(castUserId);
  }
  if (mapped == null) {
    const self = this;
    const _secureFramesRosterMap = this._secureFramesRosterMap;
    mapped = _secureFramesRosterMap.keys();
  }
  return mapped;
};
prototype["_handleSecureFramesRosterChange"] = function _handleSecureFramesRosterChange(
  changes,
  _secureFramesLastExecutedTransitionId,
  arg2,
) {
  const self = this;
  closure_1 = _secureFramesLastExecutedTransitionId;
  items = [];
  usersAdded = 0;
  _require = 0;
  const entries = Object.entries(changes.changes);
  const item = entries.forEach((item) => {
    [tmp, tmp2] = item;
    items.push(tmp);
    if (null != tmp2) {
      if (0 !== tmp2.byteLength) {
        closure_3 = closure_3 + 1;
        const _secureFramesRosterMap = self._secureFramesRosterMap;
        const result = _secureFramesRosterMap.set(tmp, tmp2);
      }
    }
    closure_0 = closure_0 + 1;
    const _secureFramesTransitionStates = self._secureFramesTransitionStates;
    value = _secureFramesTransitionStates.get(closure_1);
    const _daveKeyHolderLingerTracker = self._daveKeyHolderLingerTracker;
    let commitReceivedTime;
    if (value != null) {
      commitReceivedTime = value.commitReceivedTime;
    }
    const obj = {
      commit_ms: commitReceivedTime,
      commit_callback_ms: null,
      execute_received_ms: null,
      execute_answered_ms: null,
    };
    let commitFinishedTime;
    if (value != null) {
      commitFinishedTime = value.commitFinishedTime;
    }
    obj.commit_callback_ms = commitFinishedTime;
    let executeReceivedTime;
    if (value != null) {
      executeReceivedTime = value.executeReceivedTime;
    }
    obj.execute_received_ms = executeReceivedTime;
    let executeAnsweredTime;
    if (value != null) {
      executeAnsweredTime = value.executeAnsweredTime;
    }
    obj.execute_answered_ms = executeAnsweredTime;
    _daveKeyHolderLingerTracker.removalObserved(tmp, closure_1, obj);
    const _secureFramesRosterMap2 = self._secureFramesRosterMap;
    _secureFramesRosterMap2.delete(tmp);
  });
  let result = this._storeSecureFrameTransitionData(_secureFramesLastExecutedTransitionId, {
    usersAdded,
    usersRemoved: _require,
    rosterSizeAfter: this._secureFramesRosterMap.size,
  });
  this.emit(RTCConnectionEvent.RTCConnectionEvent.RosterMapUpdate, items);
  ({ _daveKeyHolderRoster, _updateDaveKeyHolders } = this);
  str = "reset";
  if (0 === _secureFramesLastExecutedTransitionId) {
    str = "execute";
  }
  const result1 = _updateDaveKeyHolders(
    _daveKeyHolderRoster.mlsMessageProcessed(
      _secureFramesLastExecutedTransitionId,
      this._getSecureFramesGroupMembers(changes),
      arg2,
    ),
    str,
  );
};
prototype["_updateDaveKeyHolders"] = function _updateDaveKeyHolders(_daveKeyHolderRoster) {
  str = execute;
  if (execute === undefined) {
    str = "reset";
  }
  const self = this;
  if (this._measuresDaveKeyHolderDisplay()) {
    ({ _daveKeyHolderLingerTracker, _daveKeyHolderRoster } = self);
    const _daveKeyHolderRoster2 = self._daveKeyHolderRoster;
    const keyHolders = _daveKeyHolderRoster.getKeyHolders();
    const _daveKeyHolderRoster3 = self._daveKeyHolderRoster;
    const installedUsers = _daveKeyHolderRoster2.getInstalledUsers();
    const _daveKeyHolderRoster4 = self._daveKeyHolderRoster;
    const newestGroupUsers = _daveKeyHolderRoster3.getNewestGroupUsers();
    const obj = { hasNewestGroup: null, keyLossReason: null };
    const _daveKeyHolderRoster5 = self._daveKeyHolderRoster;
    const pendingExecuteUsers = _daveKeyHolderRoster4.getPendingExecuteUsers();
    obj.hasNewestGroup = _daveKeyHolderRoster5.hasNewestGroup();
    obj.keyLossReason = str;
    _daveKeyHolderLingerTracker.rosterChanged(keyHolders, installedUsers, newestGroupUsers, pendingExecuteUsers, obj);
  }
};
prototype["_latchIsStageChannel"] = function _latchIsStageChannel() {
  const self = this;
  if (null == this._isStageChannel) {
    const channel = ChannelStore.getChannel(self._channelId);
    if (null != channel) {
      self._isStageChannel = channel.type === constants2.GUILD_STAGE_VOICE;
    }
  }
  return self._isStageChannel;
};
prototype["_ensureDaveProtocolVersionAllowed"] = function _ensureDaveProtocolVersionAllowed(
  EPOCH,
  protocol_version,
  transition_id,
) {
  const self = this;
  const _latchIsStageChannelResult = this._latchIsStageChannel();
  let flag = DaveMessageValidator.isDaveProtocolVersionAllowed(EPOCH, protocol_version, _latchIsStageChannelResult);
  if (!flag) {
    const logger = self.logger;
    const _HermesInternal = HermesInternal;
    logger.error(
      "Refusing DAVE protocol downgrade to version " + protocol_version + " at " + EPOCH + ", disconnecting.",
    );
    const obj2 = { c: constants11.DOWNGRADE_REFUSED, s: EPOCH };
    self.recordEvent(obj2);
    const obj4 = {};
    const merged = Object.assign(self._getAnalyticsProperties());
    obj4.media_session_id = self.getMediaSessionId();
    obj4.parent_media_session_id = self.parentMediaSessionId;
    obj4.refused_at = EPOCH;
    obj4.transition_id = transition_id;
    obj4.protocol_version = protocol_version;
    obj4.channel_resolved = null != _latchIsStageChannelResult;
    obj4.event_history = getEventHistoryString();
    obj4.connection_serial = self._connectionSerial;
    AnalyticsUtilsDefault.track(constants.DAVE_DOWNGRADE_REFUSED, obj4);
    const _socket = self._socket;
    flag = false;
    if (_socket != null) {
      const result = _socket.disconnectForRefusedDaveDowngrade(EPOCH);
      flag = false;
    }
  }
  return flag;
};
prototype["_handleSecureFramesPrepareTransition"] = function _handleSecureFramesPrepareTransition(
  _secureFramesLastExecutedTransitionId,
  protocol_version,
) {
  const self = this;
  closure_1 = _secureFramesLastExecutedTransitionId;
  dependencyMap = protocol_version;
  const logger = this.logger;
  logger.info(
    "Preparing DAVE protocol transition: " +
      _secureFramesLastExecutedTransitionId +
      ", protocol version: " +
      protocol_version,
  );
  this._secureFramesTransitionPrepareCount = this._secureFramesTransitionPrepareCount + 1;
  const nowResult = _connection(5606).now();
  const asyncGeneratorStep = nowResult;
  if (
    this._ensureDaveProtocolVersionAllowed(
      _connection(5831).DaveSignal.TRANSITION,
      protocol_version,
      _secureFramesLastExecutedTransitionId,
    )
  ) {
    let obj3 = { prepareReceivedTime: nowResult };
    let result = self._storeSecureFrameTransitionData(_secureFramesLastExecutedTransitionId, obj3);
    let _daveKeyHolderRoster = self._daveKeyHolderRoster;
    closure_4 = _daveKeyHolderRoster.transitionPrepareSubmitted();
    _connection = self._connection;
    try {
      if (_connection != null) {
        let result1 = _connection.prepareSecureFramesTransition(
          _secureFramesLastExecutedTransitionId,
          protocol_version,
          () => {
            if (_connection === self._connection) {
              const _daveRecipientTracker = self._daveRecipientTracker;
              _daveRecipientTracker.transitionPrepared(closure_1, protocolVersion);
              const _daveKeyHolderRoster = self._daveKeyHolderRoster;
              str = "reset";
              if (0 === closure_1) {
                str = "execute";
              }
              const result = self._updateDaveKeyHolders(
                _daveKeyHolderRoster.transitionPrepared(closure_1, closure_4),
                str,
              );
              const result1 = self._maybeSendSecureFramesTransitionReady(closure_1);
              const _secureFramesTransitionStates = self._secureFramesTransitionStates;
              if (_secureFramesTransitionStates.has(closure_1)) {
                const obj2 = { protocolVersion, prepareReceivedTime: nowResult, prepareFinishedTime: TimeUtils.now() };
                const result2 = self._storeSecureFrameTransitionData(closure_1, obj2);
                const _secureFramesTransitionStates2 = self._secureFramesTransitionStates;
                value = _secureFramesTransitionStates2.get(closure_1);
                let executeReceivedTime;
                if (value != null) {
                  executeReceivedTime = value.executeReceivedTime;
                }
                if (null != executeReceivedTime) {
                  const result3 = self._trackSecureFrameTransition(closure_1);
                }
              }
              const transitionPreparedResult1 = _daveKeyHolderRoster.transitionPrepared(closure_1, closure_4);
            }
          },
        );
      }
    } catch (tmp7) {
      let _secureFramesTransitionStates = obj._secureFramesTransitionStates;
      if (_secureFramesTransitionStates.has(tmp)) {
        let result2 = obj._storeSecureFrameTransitionData(tmp, { prepareError: true });
        let _secureFramesTransitionStates2 = obj._secureFramesTransitionStates;
        value = _secureFramesTransitionStates2.get(tmp);
        let executeReceivedTime;
        if (value != null) {
          executeReceivedTime = value.executeReceivedTime;
        }
        if (null != executeReceivedTime) {
          let result3 = obj._trackSecureFrameTransition(tmp);
        }
      }
      throw tmp7;
    }
  }
};
prototype["_handleSecureFramesPrepareEpoch"] = function _handleSecureFramesPrepareEpoch(_1, protocol_version) {
  const self = this;
  const logger = this.logger;
  logger.info("Preparing DAVE protocol epoch: " + _1 + ", protocol version: " + protocol_version);
  const str1 = _1.toString();
  if (this._ensureDaveProtocolVersionAllowed(DaveMessageValidator.DaveSignal.EPOCH, protocol_version)) {
    const _connection = self._connection;
    if (_connection != null) {
      const result = _connection.prepareSecureFramesEpoch(str1, protocol_version, self.trueChannelId);
    }
    if ("1" === str1) {
      const result1 = self._startDaveRecipientTracking();
      const _daveRecipientTracker = self._daveRecipientTracker;
      _daveRecipientTracker.mlsInit();
      ({ _daveKeyHolderRoster, _updateDaveKeyHolders } = self);
      const result2 = _updateDaveKeyHolders(_daveKeyHolderRoster.mlsReset());
      self._mlsInitReceivedTime = TimeUtils.now();
      self._sendMLSKeyPackage();
      const obj = { c: constants11.MLS_INIT };
      self.recordEvent(obj);
      const tmp3Result = TimeUtils;
    }
  }
};
prototype["_sendMLSKeyPackage"] = function _sendMLSKeyPackage() {
  const self = this;
  const _connection = this._connection;
  if (_connection != null) {
    const mLSKeyPackage = _connection.getMLSKeyPackage((arg0) => {
      const logger = self.logger;
      logger.info("Got MLS key package, sending to RTC server");
      const _socket = self._socket;
      if (_socket != null) {
        _socket.sendMLSKeyPackage(arg0);
      }
    });
  }
};
prototype["_maybeSendSecureFramesTransitionReady"] = function _maybeSendSecureFramesTransitionReady(transition_id) {
  if (0 !== transition_id) {
    const self = this;
    const logger = this.logger;
    const _HermesInternal = HermesInternal;
    logger.info("Sending DAVE protocol ready for transition ID " + transition_id);
    const _socket = this._socket;
    if (_socket != null) {
      const result = _socket.secureFramesReadyForTransition(transition_id);
    }
    const nowResult = TimeUtils.now();
    const _secureFramesTransitionStates = self._secureFramesTransitionStates;
    if (_secureFramesTransitionStates.has(transition_id)) {
      const obj2 = { readyTime: nowResult };
      const result1 = self._storeSecureFrameTransitionData(transition_id, obj2);
    }
    const _daveKeyHolderLingerTracker = self._daveKeyHolderLingerTracker;
    const obj3 = { ready_ms: nowResult };
    _daveKeyHolderLingerTracker.transitionStep(transition_id, obj3);
  }
};
prototype["_maybeTrackPreparedTransition"] = function _maybeTrackPreparedTransition(transition_id) {
  const self = this;
  const _secureFramesTransitionStates = this._secureFramesTransitionStates;
  value = _secureFramesTransitionStates.get(transition_id);
  let executeReceivedTime;
  if (value != null) {
    executeReceivedTime = value.executeReceivedTime;
  }
  if (null != executeReceivedTime) {
    const _daveJoinTimer = self._daveJoinTimer;
    _daveJoinTimer.executed(transition_id, false);
    const result = self._trackSecureFrameTransition(transition_id);
  } else if (0 === transition_id) {
    const result1 = self._trackSecureFrameTransition(transition_id);
  }
};
prototype["_handleSecureFramesExecuteTransition"] = function _handleSecureFramesExecuteTransition(
  _secureFramesLastExecutedTransitionId,
) {
  const self = this;
  importDefault = _secureFramesLastExecutedTransitionId;
  const logger = this.logger;
  logger.info("Executing DAVE protocol transition: " + _secureFramesLastExecutedTransitionId);
  this._secureFramesTransitionExecuteCount = this._secureFramesTransitionExecuteCount + 1;
  let nowResult = TimeUtils.now();
  dependencyMap = nowResult;
  let obj2 = { executeReceivedTime: nowResult, executeAnswerPending: true, executeBeforeCommit: null };
  ({ _secureFramesTransitionStates, _storeSecureFrameTransitionData } = this);
  value = _secureFramesTransitionStates.get(_secureFramesLastExecutedTransitionId);
  let commitFinishedTime;
  if (value != null) {
    commitFinishedTime = value.commitFinishedTime;
  }
  obj2.executeBeforeCommit = null == commitFinishedTime;
  let result = _storeSecureFrameTransitionData(_secureFramesLastExecutedTransitionId, obj2);
  let _daveKeyHolderLingerTracker = self._daveKeyHolderLingerTracker;
  _daveKeyHolderLingerTracker.transitionStep(_secureFramesLastExecutedTransitionId, { execute_received_ms: nowResult });
  const _connection = self._connection;
  let _daveKeyHolderRoster = self._daveKeyHolderRoster;
  const executeSubmittedResult = _daveKeyHolderRoster.executeSubmitted();
  const require = executeSubmittedResult;
  try {
    if (_connection != null) {
      let result1 = _connection.executeSecureFramesTransition(_secureFramesLastExecutedTransitionId, (ignored) => {
        if (_connection === self._connection) {
          nowResult = TimeUtils.now();
          let tmp;
          if ("ignored" !== ignored) {
            tmp = nowResult;
          }
          const obj2 = { executeAnswerPending: false, executeAnsweredTime: tmp, executeAnswerDuration: null };
          let diff;
          if ("unreported" !== ignored) {
            diff = nowResult - nowResult;
          }
          obj2.executeAnswerDuration = diff;
          const result = self._storeSecureFrameTransitionData(closure_1, obj2);
          if ("applied" === ignored) {
            const _daveKeyHolderLingerTracker = self._daveKeyHolderLingerTracker;
            _daveKeyHolderLingerTracker.transitionApplied();
          }
          if ("ignored" !== ignored) {
            const _daveKeyHolderLingerTracker2 = self._daveKeyHolderLingerTracker;
            const obj3 = { execute_answered_ms: nowResult };
            _daveKeyHolderLingerTracker2.transitionStep(closure_1, obj3);
          }
          const _daveKeyHolderRoster = self._daveKeyHolderRoster;
          let str3 = "reset";
          if ("ignored" !== ignored) {
            str3 = "execute";
          }
          const result1 = self._updateDaveKeyHolders(
            _daveKeyHolderRoster.executeAnswered(closure_1, ignored, executeSubmittedResult),
            str3,
          );
          const result2 = self._trackSecureFrameTransition(closure_1);
          const executeAnsweredResult = _daveKeyHolderRoster.executeAnswered(
            closure_1,
            ignored,
            executeSubmittedResult,
          );
        }
      });
    }
    let flag = false;
    if (null == _connection) {
      let result2 = self._storeSecureFrameTransitionData(_secureFramesLastExecutedTransitionId, {
        executeAnswerPending: false,
      });
      const _daveKeyHolderRoster2 = self._daveKeyHolderRoster;
      const result3 = self._updateDaveKeyHolders(
        _daveKeyHolderRoster2.executeAnswered(_secureFramesLastExecutedTransitionId, "ignored", executeSubmittedResult),
      );
    }
    self._secureFramesLastExecutedTransitionId = _secureFramesLastExecutedTransitionId;
    const _daveJoinTimer = self._daveJoinTimer;
    _daveJoinTimer.executed(_secureFramesLastExecutedTransitionId, flag);
    if (!flag) {
      const _daveRecipientTracker = self._daveRecipientTracker;
      _daveRecipientTracker.transitionExecuted(_secureFramesLastExecutedTransitionId);
    }
    let obj4 = { executeReceivedTime: nowResult, executeFinishedTime: TimeUtils.now(), executeError: flag };
    const result4 = self._storeSecureFrameTransitionData(_secureFramesLastExecutedTransitionId, obj4);
    const result5 = self._trackSecureFrameTransition(_secureFramesLastExecutedTransitionId);
  } catch (tmp13) {
    require("SentryUtils").captureException(tmp13);
    flag = true;
    let obj3 = require("SentryUtils");
  }
};
prototype["_handleMLSExternalSenderPackage"] = function _handleMLSExternalSenderPackage(arg0) {
  const logger = this.logger;
  logger.info("Received MLS external sender package");
  const _connection = this._connection;
  if (_connection != null) {
    const result = _connection.updateMLSExternalSender(arg0);
  }
};
prototype["_handleMLSProposals"] = function _handleMLSProposals(arg0, arg1) {
  const self = this;
  closure_1 = arg0;
  dependencyMap = arg1;
  _require = require("TimeUtils").now();
  let logger = this.logger;
  logger.info("Received MLS proposals");
  const _daveJoinTimer = this._daveJoinTimer;
  _daveJoinTimer.proposalsReceived(this._userIds.size);
  const _daveKeyHolderLingerTracker = this._daveKeyHolderLingerTracker;
  _daveKeyHolderLingerTracker.proposalsReceived();
  const _connection = this._connection;
  if (_connection != null) {
    _connection.processMLSProposals(arg1, (byteLength) => {
      const nowResult = TimeUtils.now();
      const logger = self.logger;
      logger.info("Sending MLS commit welcome message");
      closure_1.sendMLSCommitWelcome(byteLength);
      let _secureFramesNextTransitionState = self._secureFramesNextTransitionState;
      if (_secureFramesNextTransitionState == null) {
        const obj3 = { firstProposalsReceivedTime: lastProposalsReceivedTime, firstProposalsFinishedTime: nowResult };
        _secureFramesNextTransitionState = self._storeSecureFrameNextTransitionData(obj3);
      }
      _secureFramesNextTransitionState.lastProposalsReceivedTime = lastProposalsReceivedTime;
      _secureFramesNextTransitionState.lastProposalsFinishedTime = nowResult;
      let num = _secureFramesNextTransitionState.totalProposalsSize;
      if (num == null) {
        num = 0;
      }
      _secureFramesNextTransitionState.totalProposalsSize = num + byteLength.byteLength;
      let num2 = _secureFramesNextTransitionState.totalCommitWelcomeSize;
      if (num2 == null) {
        num2 = 0;
      }
      _secureFramesNextTransitionState.totalCommitWelcomeSize = num2 + byteLength.byteLength;
    });
  }
};
prototype["_handleMLSPrepareCommitTransition"] = function _handleMLSPrepareCommitTransition(
  _secureFramesLastExecutedTransitionId,
  arg1,
) {
  const self = this;
  closure_1 = _secureFramesLastExecutedTransitionId;
  dependencyMap = arg1;
  let logger = this.logger;
  logger.info("Received MLS commit for transition ID " + _secureFramesLastExecutedTransitionId);
  const nowResult = require("TimeUtils").now();
  const asyncGeneratorStep = nowResult;
  let result = this._storeSecureFrameTransitionData(_secureFramesLastExecutedTransitionId, {
    commitReceivedTime: nowResult,
  });
  const _connection = this._connection;
  if (null != _connection) {
    let _daveRecipientTracker = self._daveRecipientTracker;
    _daveRecipientTracker.mlsMessageSubmitted(_secureFramesLastExecutedTransitionId);
  }
  const _daveKeyHolderRoster = self._daveKeyHolderRoster;
  _require = _daveKeyHolderRoster.mlsMessageSubmitted();
  if (_connection != null) {
    let result1 = _connection.prepareMLSCommitTransition(
      _secureFramesLastExecutedTransitionId,
      arg1,
      (arg0, protocolVersion, memberIds) => {
        if (_connection === self._connection) {
          const obj2 = {
            protocolVersion,
            commitReceivedTime: nowResult,
            commitFinishedTime: TimeUtils.now(),
            commitSize: byteLength.byteLength,
            commitError: !arg0,
          };
          const result = self._storeSecureFrameTransitionData(closure_1, obj2);
          if (arg0) {
            self._handleMLSSuccess();
            const result1 = self._handleSecureFramesRosterChange(memberIds, closure_1, closure_0);
            const _daveRecipientTracker2 = self._daveRecipientTracker;
            _daveRecipientTracker2.mlsMessageProcessed(
              closure_1,
              true,
              protocolVersion,
              self._getSecureFramesGroupMembers(memberIds),
            );
            const result2 = self._maybeSendSecureFramesTransitionReady(closure_1);
            const _daveJoinTimer = self._daveJoinTimer;
            _daveJoinTimer.joinSucceeded(closure_1, 0 === closure_1);
            const result3 = self._maybeTrackPreparedTransition(closure_1);
          } else {
            const logger = self.logger;
            const _HermesInternal = HermesInternal;
            logger.warn("Failed to process MLS commit for transition ID " + closure_1);
            const _daveRecipientTracker = self._daveRecipientTracker;
            _daveRecipientTracker.mlsMessageProcessed(closure_1, false, protocolVersion, []);
            const _secureFramesTransitionStates = self._secureFramesTransitionStates;
            value = _secureFramesTransitionStates.get(closure_1);
            let executeReceivedTime;
            if (value != null) {
              executeReceivedTime = value.executeReceivedTime;
            }
            if (null != executeReceivedTime) {
              const result4 = self._trackSecureFrameTransition(closure_1);
            }
            self._mlsSessionResetStartTime = TimeUtils.now();
            if (self._flagMLSInvalidCommitWelcome(closure_1)) {
              const result5 = self._handleSecureFramesInit(protocolVersion);
            }
            const tmp27Result = TimeUtils;
          }
        }
      },
    );
  }
};
prototype["_handleMLSWelcome"] = function _handleMLSWelcome(_secureFramesLastExecutedTransitionId, arg1) {
  const self = this;
  closure_1 = _secureFramesLastExecutedTransitionId;
  dependencyMap = arg1;
  const logger = this.logger;
  logger.info("Received MLS welcome for transition ID " + _secureFramesLastExecutedTransitionId);
  const nowResult = require("TimeUtils").now();
  const asyncGeneratorStep = nowResult;
  let result = this._storeSecureFrameTransitionData(_secureFramesLastExecutedTransitionId, {
    welcomeReceivedTime: nowResult,
  });
  const _connection = this._connection;
  if (null != _connection) {
    let _daveRecipientTracker = self._daveRecipientTracker;
    _daveRecipientTracker.mlsMessageSubmitted(_secureFramesLastExecutedTransitionId);
  }
  const _daveKeyHolderRoster = self._daveKeyHolderRoster;
  _require = _daveKeyHolderRoster.mlsMessageSubmitted();
  if (_connection != null) {
    _connection.processMLSWelcome(_secureFramesLastExecutedTransitionId, arg1, (arg0, protocolVersion, memberIds) => {
      if (_connection === self._connection) {
        const obj2 = {
          protocolVersion,
          welcomeReceivedTime: nowResult,
          welcomeFinishedTime: TimeUtils.now(),
          welcomeSize: byteLength.byteLength,
          welcomeError: !arg0,
        };
        const result = self._storeSecureFrameTransitionData(closure_1, obj2);
        if (arg0) {
          self._handleMLSSuccess();
          const result1 = self._handleSecureFramesRosterChange(memberIds, closure_1, closure_0);
          const _daveRecipientTracker2 = self._daveRecipientTracker;
          _daveRecipientTracker2.mlsMessageProcessed(
            closure_1,
            true,
            protocolVersion,
            self._getSecureFramesGroupMembers(memberIds),
          );
          const result2 = self._maybeSendSecureFramesTransitionReady(closure_1);
          const _daveJoinTimer = self._daveJoinTimer;
          _daveJoinTimer.joinSucceeded(closure_1, 0 === closure_1);
          const result3 = self._maybeTrackPreparedTransition(closure_1);
        } else {
          const _daveRecipientTracker = self._daveRecipientTracker;
          _daveRecipientTracker.mlsMessageProcessed(closure_1, false, protocolVersion, []);
          const _secureFramesTransitionStates = self._secureFramesTransitionStates;
          value = _secureFramesTransitionStates.get(closure_1);
          let executeReceivedTime;
          if (value != null) {
            executeReceivedTime = value.executeReceivedTime;
          }
          if (null != executeReceivedTime) {
            const result4 = self._trackSecureFrameTransition(closure_1);
          }
          self._mlsSessionResetStartTime = TimeUtils.now();
          if (self._flagMLSInvalidCommitWelcome(closure_1)) {
            self._sendMLSKeyPackage();
          }
          const tmp25Result = TimeUtils;
        }
      }
    });
  }
};
prototype["_getDaveVoiceStateUserIds"] = function _getDaveVoiceStateUserIds() {
  items = [this.userId];
  const keys = Object.keys(VoiceStateStore.getVoiceStatesForChannel(this.channelId));
  HermesBuiltin.arraySpread(keys.map(castUserId), 1);
  return items;
};
prototype["_measuresDaveKeyHolderDisplay"] = function _measuresDaveKeyHolderDisplay() {
  return !this._davePassthroughInit;
};
prototype["_updateDaveRtcMembers"] = function _updateDaveRtcMembers() {
  const self = this;
  if (this._daveRecipientsActive) {
    const _daveRecipientTracker = self._daveRecipientTracker;
    const result = _daveRecipientTracker.connectedUsersChanged(self._userIds);
    const _daveKeyHolderLingerTracker = self._daveKeyHolderLingerTracker;
    _daveKeyHolderLingerTracker.gatewayUsersChanged(self._userIds);
  }
};
prototype["_startDaveRecipientTracking"] = function _startDaveRecipientTracking() {
  const self = this;
  if (!this._daveRecipientsActive) {
    self._daveRecipientsActive = true;
    const result = self._handleDaveVoiceStatesChange();
    const result1 = self._updateDaveRtcMembers();
  }
};
prototype["_isDaveStreamOwner"] = function _isDaveStreamOwner() {};
prototype["_trackDaveRecipientSummary"] = function _trackDaveRecipientSummary() {
  const self = this;
  const _daveRecipientTracker = this._daveRecipientTracker;
  const finishResult = _daveRecipientTracker.finish();
  let finishResult1;
  if (this._measuresDaveKeyHolderDisplay()) {
    const _daveKeyHolderLingerTracker = self._daveKeyHolderLingerTracker;
    finishResult1 = _daveKeyHolderLingerTracker.finish();
  }
  let tmp3 = null != finishResult1;
  if (tmp3) {
    tmp3 = finishResult1.beforeJoin.count + finishResult1.afterLeave.count > 0;
  }
  if (tmp4) {
    const obj3 = {};
    const merged = Object.assign(self._getAnalyticsProperties());
    obj3.media_session_id = self.getMediaSessionId();
    ({ parentMediaSessionId: obj2.parent_media_session_id, _connectionSerial: obj2.connection_serial } = self);
    obj3.stream_owner = self._isDaveStreamOwner();
    const _connection = self._connection;
    let daveWasmAbortCount;
    if (_connection != null) {
      daveWasmAbortCount = _connection.daveWasmAbortCount;
    }
    obj3.dave_wasm_abort_count = daveWasmAbortCount;
    let count;
    if (finishResult1 != null) {
      count = finishResult1.classes.group_stall.count;
    }
    obj3.dave_linger_group_stall_count = count;
    let totalDuration;
    if (finishResult1 != null) {
      totalDuration = finishResult1.classes.group_stall.totalDuration;
    }
    obj3.dave_linger_group_stall_total_duration = totalDuration;
    let count1;
    if (finishResult1 != null) {
      count1 = finishResult1.classes.client_execute.count;
    }
    obj3.dave_linger_client_execute_count = count1;
    let totalDuration1;
    if (finishResult1 != null) {
      totalDuration1 = finishResult1.classes.client_execute.totalDuration;
    }
    obj3.dave_linger_client_execute_total_duration = totalDuration1;
    let count2;
    if (finishResult1 != null) {
      count2 = finishResult1.classes.presence.count;
    }
    obj3.dave_linger_presence_count = count2;
    let totalDuration2;
    if (finishResult1 != null) {
      totalDuration2 = finishResult1.classes.presence.totalDuration;
    }
    obj3.dave_linger_presence_total_duration = totalDuration2;
    let count3;
    if (finishResult1 != null) {
      count3 = finishResult1.classes.unknown.count;
    }
    obj3.dave_linger_unknown_count = count3;
    let totalDuration3;
    if (finishResult1 != null) {
      totalDuration3 = finishResult1.classes.unknown.totalDuration;
    }
    obj3.dave_linger_unknown_total_duration = totalDuration3;
    let proposal_ms;
    if (finishResult1 != null) {
      const longest = finishResult1.longest;
      if (longest != null) {
        proposal_ms = longest.proposal_ms;
      }
    }
    obj3.dave_longest_linger_proposal_ms = proposal_ms;
    let proposal_batches;
    if (finishResult1 != null) {
      const longest2 = finishResult1.longest;
      if (longest2 != null) {
        proposal_batches = longest2.proposal_batches;
      }
    }
    obj3.dave_longest_linger_proposal_batches = proposal_batches;
    let _class;
    if (finishResult1 != null) {
      const longest3 = finishResult1.longest;
      if (longest3 != null) {
        _class = longest3.class;
      }
    }
    obj3.dave_longest_linger_class = _class;
    let direction;
    if (finishResult1 != null) {
      const longest4 = finishResult1.longest;
      if (longest4 != null) {
        direction = longest4.direction;
      }
    }
    obj3.dave_longest_linger_direction = direction;
    let key_source;
    if (finishResult1 != null) {
      const longest5 = finishResult1.longest;
      if (longest5 != null) {
        key_source = longest5.key_source;
      }
    }
    obj3.dave_longest_linger_key_source = key_source;
    let presence_first_lost;
    if (finishResult1 != null) {
      const longest6 = finishResult1.longest;
      if (longest6 != null) {
        presence_first_lost = longest6.presence_first_lost;
      }
    }
    obj3.dave_longest_linger_presence_first_lost = presence_first_lost;
    let presence_lost_gap_ms;
    if (finishResult1 != null) {
      const longest7 = finishResult1.longest;
      if (longest7 != null) {
        presence_lost_gap_ms = longest7.presence_lost_gap_ms;
      }
    }
    obj3.dave_longest_linger_presence_lost_gap_ms = presence_lost_gap_ms;
    let presence_returned;
    if (finishResult1 != null) {
      const longest8 = finishResult1.longest;
      if (longest8 != null) {
        presence_returned = longest8.presence_returned;
      }
    }
    obj3.dave_longest_linger_presence_returned = presence_returned;
    let prop;
    if (finishResult1 != null) {
      const longest9 = finishResult1.longest;
      if (longest9 != null) {
        prop = longest9.in_newest_group_at_end;
      }
    }
    obj3.dave_longest_linger_in_newest_group_at_end = prop;
    let transitions_applied;
    if (finishResult1 != null) {
      const longest10 = finishResult1.longest;
      if (longest10 != null) {
        transitions_applied = longest10.transitions_applied;
      }
    }
    obj3.dave_longest_linger_transitions_applied = transitions_applied;
    let commit_ms;
    if (finishResult1 != null) {
      const longest11 = finishResult1.longest;
      if (longest11 != null) {
        commit_ms = longest11.commit_ms;
      }
    }
    obj3.dave_longest_linger_commit_ms = commit_ms;
    let commit_callback_ms;
    if (finishResult1 != null) {
      const longest12 = finishResult1.longest;
      if (longest12 != null) {
        commit_callback_ms = longest12.commit_callback_ms;
      }
    }
    obj3.dave_longest_linger_commit_callback_ms = commit_callback_ms;
    let ready_ms;
    if (finishResult1 != null) {
      const longest13 = finishResult1.longest;
      if (longest13 != null) {
        ready_ms = longest13.ready_ms;
      }
    }
    obj3.dave_longest_linger_ready_ms = ready_ms;
    let execute_received_ms;
    if (finishResult1 != null) {
      const longest14 = finishResult1.longest;
      if (longest14 != null) {
        execute_received_ms = longest14.execute_received_ms;
      }
    }
    obj3.dave_longest_linger_execute_received_ms = execute_received_ms;
    let execute_answered_ms;
    if (finishResult1 != null) {
      const longest15 = finishResult1.longest;
      if (longest15 != null) {
        execute_answered_ms = longest15.execute_answered_ms;
      }
    }
    obj3.dave_longest_linger_execute_answered_ms = execute_answered_ms;
    let ended_by_ws_drop;
    if (finishResult1 != null) {
      const longest16 = finishResult1.longest;
      if (longest16 != null) {
        ended_by_ws_drop = longest16.ended_by_ws_drop;
      }
    }
    obj3.dave_longest_linger_ended_by_ws_drop = ended_by_ws_drop;
    let max_heartbeat_rtt_ms;
    if (finishResult1 != null) {
      const longest17 = finishResult1.longest;
      if (longest17 != null) {
        max_heartbeat_rtt_ms = longest17.max_heartbeat_rtt_ms;
      }
    }
    obj3.dave_longest_linger_max_heartbeat_rtt_ms = max_heartbeat_rtt_ms;
    let prop1;
    if (finishResult1 != null) {
      const longest18 = finishResult1.longest;
      if (longest18 != null) {
        prop1 = longest18.max_event_loop_lag_ms;
      }
    }
    obj3.dave_longest_linger_max_event_loop_lag_ms = prop1;
    let end_reason;
    if (finishResult1 != null) {
      const longest19 = finishResult1.longest;
      if (longest19 != null) {
        end_reason = longest19.end_reason;
      }
    }
    obj3.dave_longest_linger_end_reason = end_reason;
    let encryptedDuration;
    if (finishResult != null) {
      encryptedDuration = finishResult.encryptedDuration;
    }
    obj3.encrypted_duration = encryptedDuration;
    let mirrorUncertainCount;
    if (finishResult != null) {
      mirrorUncertainCount = finishResult.mirrorUncertainCount;
    }
    obj3.mirror_uncertain_count = mirrorUncertainCount;
    let lingerCount;
    if (finishResult != null) {
      lingerCount = finishResult.lingerCount;
    }
    obj3.linger_count = lingerCount;
    let lingerTotalDuration;
    if (finishResult != null) {
      lingerTotalDuration = finishResult.lingerTotalDuration;
    }
    obj3.linger_total_duration = lingerTotalDuration;
    let lingerMaxDuration;
    if (finishResult != null) {
      lingerMaxDuration = finishResult.lingerMaxDuration;
    }
    obj3.linger_max_duration = lingerMaxDuration;
    let lingerMaxCause;
    if (finishResult != null) {
      lingerMaxCause = finishResult.lingerMaxCause;
    }
    obj3.linger_max_cause = lingerMaxCause;
    let count4;
    if (finishResult1 != null) {
      count4 = finishResult1.beforeJoin.count;
    }
    obj3.display_linger_before_join_count = count4;
    let totalDuration4;
    if (finishResult1 != null) {
      totalDuration4 = finishResult1.beforeJoin.totalDuration;
    }
    obj3.display_linger_before_join_total_duration = totalDuration4;
    let maxDuration;
    if (finishResult1 != null) {
      maxDuration = finishResult1.beforeJoin.maxDuration;
    }
    obj3.display_linger_before_join_max_duration = maxDuration;
    let count5;
    if (finishResult1 != null) {
      count5 = finishResult1.afterLeave.count;
    }
    obj3.display_linger_after_leave_count = count5;
    let totalDuration5;
    if (finishResult1 != null) {
      totalDuration5 = finishResult1.afterLeave.totalDuration;
    }
    obj3.display_linger_after_leave_total_duration = totalDuration5;
    let maxDuration1;
    if (finishResult1 != null) {
      maxDuration1 = finishResult1.afterLeave.maxDuration;
    }
    obj3.display_linger_after_leave_max_duration = maxDuration1;
    AnalyticsUtilsDefault.track(constants.DAVE_DECRYPT_GAP_SUMMARY, obj3);
  }
  tmp4 = null != finishResult || tmp3;
};
prototype["_handleMLSSuccess"] = function _handleMLSSuccess() {
  this._trackMLSFailures({ recovered: true, downgraded: false });
  this._mlsSessionResetStartTime = undefined;
  this._consecutiveMLSInvalidMessages = 0;
  const _mlsFailureReconnectBackoff = this._mlsFailureReconnectBackoff;
  _mlsFailureReconnectBackoff.succeed();
};
prototype["_flagMLSInvalidCommitWelcome"] = function _flagMLSInvalidCommitWelcome(transition_id) {
  const self = this;
  this._consecutiveMLSInvalidMessages = this._consecutiveMLSInvalidMessages + 1;
  if (this._consecutiveMLSInvalidMessages >= 5) {
    const logger2 = self.logger;
    const _HermesInternal2 = HermesInternal;
    logger2.error(
      "" + self._consecutiveMLSInvalidMessages + " consecutive invalid MLS commit/welcome messages, disconnecting.",
    );
    self._consecutiveMLSInvalidMessages = 0;
    const _socket2 = self._socket;
    if (_socket2 != null) {
      const result = _socket2.disconnectForRepeatedMLSInvalidMessages(tmp8);
    }
    return false;
  } else {
    const logger = self.logger;
    const _HermesInternal = HermesInternal;
    logger.info("Flagging invalid MLS commit/welcome for transition ID " + transition_id);
    const _socket = self._socket;
    if (_socket != null) {
      const result1 = _socket.flagMLSInvalidCommitWelcome(transition_id);
    }
    return true;
  }
};
prototype["_handleMLSFailure"] = function _handleMLSFailure(source, reason) {
  const self = this;
  const nowResult = TimeUtils.now();
  this._nextFailureId = +this._nextFailureId + 1;
  this.recordEvent({ c: constants11.MLS_FAILURE, i: +this._nextFailureId });
  const _mlsFailures = this._mlsFailures;
  const obj3 = {
    id: +this._nextFailureId,
    source,
    reason,
    count: 1,
    countDuringReset: null,
    firstOccurrence: null,
    timeSinceInit: null,
    eventLog: null,
  };
  let num = 0;
  if (null != this._mlsSessionResetStartTime) {
    num = 1;
  }
  obj3.countDuringReset = num;
  obj3.firstOccurrence = nowResult;
  let diff;
  if (null != self._mlsInitReceivedTime) {
    diff = nowResult - self._mlsInitReceivedTime;
  }
  obj3.timeSinceInit = diff;
  obj3.eventLog = getEventHistoryString();
  _mlsFailures.push(obj3);
  if (source.includes("GetPersistedKeyPair")) {
    const obj5 = { title: null, body: null };
    const intl = util.intl;
    obj5.title = intl.string(util.t.fJUioH);
    const intl2 = util.intl;
    obj5.body = intl2.string(util.t.CQLWvo);
    AlertActionCreatorsDefault.show(obj5);
  } else {
    const result = self._alertMLSFailureDebouced(source, reason);
  }
  const obj2 = { c: constants11.MLS_FAILURE, i: +this._nextFailureId };
};
prototype["_trackMLSFailures"] = function _trackMLSFailures(arg0) {
  const self = this;
  ({ recovered, downgraded } = arg0);
  const nowResult = TimeUtils.now();
  const mediaSessionId = this.getMediaSessionId();
  if (null != this._mlsSessionResetStartTime) {
    const diff = nowResult - self._mlsSessionResetStartTime;
  }
  for (const item10022 of tmp4) {
    let firstOccurrence = item10022.firstOccurrence;
    ({ id, source, reason, count, countDuringReset, timeSinceInit, eventLog } = item10022);
    let obj2 = AnalyticsUtilsDefault;
    let obj3 = {};
    let merged = Object.assign(self._getAnalyticsProperties());
    obj3.media_session_id = mediaSessionId;
    obj3.parent_media_session_id = self.parentMediaSessionId;
    obj3.failure_id = id;
    obj3.failure_time = firstOccurrence - self._createdTime;
    obj3.failure_source = source;
    obj3.failure_reason = reason;
    obj3.failure_count = count;
    obj3.failure_was_recovered = recovered;
    obj3.failure_cleared_by_downgrade = downgraded;
    obj3.time_since_first_occurrence = nowResult - firstOccurrence;
    obj3.time_since_last_reset = diff;
    obj3.failure_count_during_reset = countDuringReset;
    obj3.time_since_init = timeSinceInit;
    obj3.event_history = eventLog;
    obj3.connection_serial = self._connectionSerial;
    let trackResult = obj2.track(constants.MLS_FAILURES, obj3);
    continue;
  }
  self._mlsFailures = [];
};
prototype["_alertMLSFailure"] = function _alertMLSFailure(arg0, arg1) {
  const currentUser = UserStore.getCurrentUser();
  let isStaffResult;
  if (currentUser != null) {
    isStaffResult = currentUser.isStaff();
  }
  if (!isStaffResult) {
    let isStaffPersonalResult;
    if (currentUser != null) {
      isStaffPersonalResult = currentUser.isStaffPersonal();
    }
    isStaffResult = isStaffPersonalResult;
  }
  if (isStaffResult) {
    const obj = { title: null, body: null };
    const _HermesInternal = HermesInternal;
    obj.title = "MLS Error in " + arg0;
    const _HermesInternal2 = HermesInternal;
    obj.body =
      "Error: " +
      arg1 +
      "! Please upload your logs in A/V settings and ask everyone in the call to do the same, and ping us in #av-e2ee in Core Tech!";
    AlertActionCreatorsDefault.show(obj);
  }
};
prototype["_handlWebTransportAck"] = function _handlWebTransportAck(arg0, arg1) {
  this.emit(RTCConnectionEvent.RTCConnectionEvent.WebTransportAck, arg0, arg1);
};
prototype["getExtraConnectionOptions"] = function getExtraConnectionOptions() {
  return {};
};
prototype["configureMediaConnection"] = function configureMediaConnection() {};
prototype["getMediaStreamKey"] = function getMediaStreamKey() {};
prototype["isStreamSender"] = function isStreamSender() {
  return false;
};
prototype["shouldReport"] = function shouldReport() {
  const currentUser = UserStore.getCurrentUser();
  let isStaffResult;
  if (currentUser != null) {
    isStaffResult = currentUser.isStaff();
  }
  if (!isStaffResult) {
    let isStaffPersonalResult;
    if (currentUser != null) {
      isStaffPersonalResult = currentUser.isStaffPersonal();
    }
    if (!isStaffPersonalResult) {
      const E2eLatencyMeasurementExperiment = E2eLatencyMeasurementExperiment2.E2eLatencyMeasurementExperiment;
      if (E2eLatencyMeasurementExperiment.getConfig({ location: "RTCConnection" }).enabled) {
        return true;
      } else {
        const self = this;
        if (this.context === constants6.STREAM) {
          if (null != self.parentMediaSessionId) {
            let parentMediaSessionId = self.parentMediaSessionId;
          }
          let tmp6 = null != parentMediaSessionId;
          if (tmp6) {
            tmp6 = MurmurHashV3Default.v3(parentMediaSessionId) % 100 < 5;
          }
          return tmp6;
        }
        parentMediaSessionId = self.getMediaSessionId();
      }
    }
  }
  return true;
};
prototype["shouldReportPeriodicStats"] = function shouldReportPeriodicStats(periodicStats) {
  let shouldReportResult = periodicStats.length <= 10;
  if (shouldReportResult) {
    const self = this;
    shouldReportResult = this.shouldReport();
  }
  return shouldReportResult;
};
prototype["getVideoDeviceName"] = function getVideoDeviceName() {
  const videoDeviceId = MediaEngineStore.getVideoDeviceId();
  const tmp2 = MediaEngineStore.getVideoDevices()[videoDeviceId];
  let name;
  if (tmp2 != null) {
    name = tmp2.name;
  }
  return name;
};
prototype["getInputDeviceSampleRate"] = function getInputDeviceSampleRate() {
  const _voiceQuality = this._voiceQuality;
  let prop;
  if (_voiceQuality != null) {
    prop = _voiceQuality.getAudioDeviceStats().input_device_session_sample_rate;
  }
  if (prop == null) {
    prop = null;
  }
  return prop;
};
prototype["startWebTransport"] = function startWebTransport() {
  if (null != this._socket) {
    const _socket = this._socket;
    _socket.startWebTransport();
  }
};
prototype["getVoiceAddress"] = function getVoiceAddress() {
  const self = this;
  let tmp = null;
  if (null != this._connection) {
    tmp = null;
    if (null != self._sfuEndpoint) {
      tmp = null;
      if (null != self.port) {
        const obj = { address: self._sfuEndpoint.address, port: self.port };
        tmp = obj;
      }
    }
  }
  return tmp;
};
const size = fn(2);
let result = size.fileFinishedImporting("lib/RTCConnection.tsx");

export default RTCConnection;
export { castUserId };
