// discord_app/modules/errors/av_errors/AVErrorAnalytics.tsx
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import ProcessUtilsDefault from "../../../utils/ProcessUtils.native.tsx";
import CrossPlatformNativeUtilsDefault from "../../../utils/CrossPlatformNativeUtils.native.tsx";
import WindowVisibilityVideoManager2 from "../../../lib/WindowVisibilityVideoManager.tsx";
import sanitizeAudioDeviceHardwareIdDefault from "../../media_engine/sanitizeAudioDeviceHardwareId.tsx";
import VideoQualityStats from "../../../lib/VideoQualityStats.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import MediaEngineStatsStore from "../../media_engine/MediaEngineStatsStore.tsx";
import ApplicationStreamingSettingsStore from "../../../stores/ApplicationStreamingSettingsStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import MediaEngineStore from "../../../stores/MediaEngineStore.tsx";
import RTCConnectionStore from "../../../stores/RTCConnectionStore.tsx";
import RTCRegionStore from "../../../stores/RTCRegionStore.tsx";
import SelectedChannelStore from "../../../stores/SelectedChannelStore.tsx";
import StreamRTCConnectionStore from "../../../stores/StreamRTCConnectionStore.tsx";

const require = globalThis.__r;

require = fn;
function getCurrentScreenshareCaptureMethod(mediaEngineConnectionId) {
  const connectionStats = MediaEngineStatsStore.getConnectionStats(mediaEngineConnectionId);
  const lastConnectionStats = MediaEngineStatsStore.getLastConnectionStats(mediaEngineConnectionId);
  if (null != connectionStats) {
    if (null != lastConnectionStats) {
      const obj = {};
      items = [
        "videohookFrames",
        "hybridDxgiFrames",
        "hybridGdiFrames",
        "hybridVideohookFrames",
        "hybridGraphicsCaptureFrames",
        "hybridGdiBitBltFrames",
        "hybridGdiPrintWindowFrames",
        "quartzFrames",
        "screenCaptureKitFrames",
      ];
      const iter = items[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp6 = nextResult;
        let screenshare = lastConnectionStats.stats.screenshare;
        let num;
        if (screenshare != null) {
          num = screenshare[tmp6];
        }
        if (num == null) {
          num = 0;
        }
        let screenshare2 = connectionStats.stats.screenshare;
        let num2;
        let tmp8 = num;
        if (screenshare2 != null) {
          num2 = screenshare2[tmp6];
        }
        if (num2 == null) {
          num2 = 0;
        }
        obj[tmp6] = num2 - tmp8;
        continue;
      }
      let num3 = -1;
      let tmp12 = null;
      const _Object = Object;
      const entries = Object.entries(obj);
      const tmp16 = entries[Symbol.iterator]();
      while (tmp16 !== undefined) {
        [, tmp23] = tmp18;
        if (tmp23 > num3) {
          num3 = tmp23;
          tmp12 = tmp22;
        }
        continue;
      }
      let tmp26 = null;
      if (num3 > 0) {
        tmp26 = tmp12;
      }
      return tmp26;
    }
  }
  return null;
}
const getSystemAnalyticsInfo = fn(5466).getSystemAnalyticsInfo;
const AnalyticEvents = fn(1071).AnalyticEvents;
const Constants = fn(5451);
({ MediaEngineContextTypes: closure_14, SIMULCAST_HQ_QUALITY: closure_15 } = Constants);
const size = fn(2);
const result = size.fileFinishedImporting("modules/errors/av_errors/AVErrorAnalytics.tsx");

export function sendAVErrorAnalyticsEvent(error, context) {
  _require = error;
  errorInfo = require("AVError").getErrorInfo(error);
  let channelId;
  const voiceChannelId = videoEncoder.getVoiceChannelId();
  if ("channelId" in context) {
    channelId = context.channelId;
  }
  let tmp6 = null;
  if (channelId == null) {
    channelId = voiceChannelId;
  }
  if (channelId == tmp6) {
    channelId = null;
  }
  const channel = errorMessage.getChannel(channelId);
  let streamKey;
  if ("streamKey" in context) {
    streamKey = context.streamKey;
  }
  let mediaContext;
  if ("mediaContext" in context) {
    mediaContext = context.mediaContext;
  }
  let underlyingError;
  if ("underlyingError" in context) {
    underlyingError = context.underlyingError;
  }
  errorMessage = undefined;
  if ("errorMessage" in context) {
    errorMessage = context.errorMessage;
  }
  let mediaSessionId;
  if ("mediaSessionId" in context) {
    mediaSessionId = context.mediaSessionId;
  }
  let rtcConnectionId;
  if ("rtcConnectionId" in context) {
    rtcConnectionId = context.rtcConnectionId;
  }
  let videoCodec;
  if ("videoCodec" in context) {
    videoCodec = context.videoCodec;
  }
  videoEncoder = undefined;
  if ("videoEncoder" in context) {
    videoEncoder = context.videoEncoder;
  }
  let videoDecoder;
  if ("videoDecoder" in context) {
    videoDecoder = context.videoDecoder;
  }
  let prop;
  if ("audioCaptureSampleRateMismatchPercent" in context) {
    prop = context.audioCaptureSampleRateMismatchPercent;
  }
  let audioInputDeviceName;
  if ("audioInputDeviceName" in context) {
    audioInputDeviceName = context.audioInputDeviceName;
  }
  let prop1;
  if ("audioOutputDeviceName" in context) {
    prop1 = context.audioOutputDeviceName;
  }
  let prop2 = null;
  if ("audioInputDeviceHardwareId" in context) {
    prop2 = context.audioInputDeviceHardwareId;
  }
  let prop3 = null;
  if ("audioOutputDeviceHardwareId" in context) {
    prop3 = context.audioOutputDeviceHardwareId;
  }
  let videoDeviceName;
  if ("videoDeviceName" in context) {
    videoDeviceName = context.videoDeviceName;
  }
  let userId;
  if ("userId" in context) {
    userId = context.userId;
  }
  let prop4;
  if ("voiceProcessingErrorDetails" in context) {
    prop4 = context.voiceProcessingErrorDetails;
  }
  let decodeStreamKeyResult = null;
  if (tmp6 != streamKey) {
    decodeStreamKeyResult = tmp(tmp2[13]).decodeStreamKey(streamKey);
    const tmpResult = tmp(tmp2[13]);
  }
  let rTCConnection = null;
  if (tmp6 != streamKey) {
    rTCConnection = videoDecoder.getRTCConnection(streamKey);
  }
  let rTCConnection1 = rTCConnection;
  if (tmp6 == streamKey) {
    rTCConnection1 = rtcConnectionId.getRTCConnection();
  }
  let tmp28 = null;
  if (tmp6 != streamKey) {
    let streamApplication;
    if (rTCConnection != tmp6) {
      let analyticsContext = rTCConnection.analyticsContext;
      if (analyticsContext != tmp6) {
        streamApplication = analyticsContext.streamApplication;
      }
    }
    tmp28 = streamApplication;
  }
  state = underlyingError.getState();
  ({ resolution: closure_23, fps: closure_24 } = state);
  const obj = require("AVError");
  const runningGameAnalytics = require("GameAnalyticsUtils").getRunningGameAnalytics(tmp28);
  ({ gameName: closure_25, gameId: closure_26, exe: closure_27, distributor: closure_28 } = runningGameAnalytics);
  const isErrorOutbound = errorInfo.isErrorOutbound;
  if (mediaContext == tmp6) {
    mediaContext = audioInputDeviceName.DEFAULT;
  }
  if (tmp6 != decodeStreamKeyResult) {
    userId = decodeStreamKeyResult.ownerId;
  }
  if (tmp6 != rTCConnection) {
    let voiceParticipantType;
    if (rTCConnection != tmp6) {
      voiceParticipantType = rTCConnection.getVoiceParticipantType();
    }
  } else {
    let str = "receiver";
    if (isErrorOutbound) {
      str = "sender";
    }
  }
  let mediaEngineConnectionId;
  if (rTCConnection1 != tmp6) {
    mediaEngineConnectionId = rTCConnection1.getMediaEngineConnectionId();
  }
  if (mediaEngineConnectionId == tmp6) {
    mediaEngineConnectionId = null;
  }
  if (tmp6 != streamKey) {
    if (tmp6 != decodeStreamKeyResult) {
      if (isErrorOutbound) {
        let found;
        if (!tmp39) {
          const outboundStats = rTCConnection1.getOutboundStats();
          tmp6 = outboundStats == tmp6;
          if (!tmp6) {
            found = outboundStats.find((quality) => quality.quality === prop1);
          }
        }
        let inboundStats = found;
      } else if (!tmp39) {
        inboundStats = rTCConnection1.getInboundStats(decodeStreamKeyResult.ownerId);
      }
    }
  }
  if (isErrorOutbound) {
    let outboundStats1;
    if (rTCConnection1 != tmp6) {
      outboundStats1 = rTCConnection1.getOutboundStats();
    }
    if (outboundStats1 == tmp6) {
      outboundStats1 = [];
    }
    let maxByResult = inboundStats1(tmp2[15]).maxBy(outboundStats1, (num_frames) => num_frames.num_frames);
    if (maxByResult == tmp6) {
      maxByResult = null;
    }
    let tmp35 = maxByResult;
    const obj5 = inboundStats1(tmp2[15]);
  } else {
    tmp35 = null;
    if (tmp6 != userId) {
      inboundStats1 = undefined;
      if (rTCConnection1 != tmp6) {
        inboundStats1 = rTCConnection1.getInboundStats(userId);
      }
      tmp35 = inboundStats1;
    }
  }
  inboundStats1 = tmp35;
  const tmpResult2 = require("GameAnalyticsUtils");
  mediaContext().then((cpu_brand) => {
    const inputDevices = MediaEngineStore.getInputDevices();
    const tmp2 = inputDevices[MediaEngineStore.getInputDeviceId(MediaEngineStore)];
    const outputDevices = MediaEngineStore.getOutputDevices();
    const tmp4 = outputDevices[MediaEngineStore.getOutputDeviceId(MediaEngineStore)];
    const obj2 = {
      error_name: error.valueOf(),
      error_code: errorInfo.errorCode,
      error_severity: errorInfo.severity,
      error_category: errorInfo.category,
      underlying_error: null,
      error_message: null,
      guild_id: null,
      channel_id: null,
      channel_type: null,
      rtc_connection_id: null,
      media_session_id: null,
      parent_media_session_id: null,
      context: null,
      voice_backend_version: null,
      rtc_worker_backend_version: null,
      guild_region: null,
      hostname: null,
      duration: null,
      participant_type: null,
      num_frames: null,
      num_packets: null,
      num_bytes: null,
      num_packets_lost: null,
      video_codec: null,
      video_encoder: null,
      video_decoder: null,
      audio_capture_sample_rate_mismatch_percent: null,
      audio_capture_processing_sample_rate: null,
      voice_processing_process_time_us: null,
      voice_processing_frame_count: null,
      voice_processing_sample_rate: null,
      voice_processing_setup_count: null,
      incoming_video_stopped_for_occlusion: null,
      bitrate: null,
      target_bitrate: null,
      fps: null,
      target_fps: null,
      sender_user_id: null,
      stream_region: null,
      stream_source_type: null,
      num_stream_viewers: null,
      video_input_resolution_height: null,
      video_input_frame_rate: null,
      screenshare_capture_method: null,
      share_application_name: null,
      share_application_id: null,
      share_application_executable: null,
      share_application_distributor: null,
      cpu_brand: null,
      cpu_vendor: null,
      cpu_memory: null,
      gpu_brand: null,
      gpu_count: null,
      gpu_memory: null,
      gpu_device_vendor_id: null,
      gpu_device_device_id: null,
      gpu_device_sub_sys_id: null,
      gpu_device_revision: null,
      gpu_driver_version: null,
      cpu_usage: null,
      memory_usage: null,
      outbound_bitrate_estimate: null,
      inbound_bitrate_estimate: null,
      hardware_enabled: null,
      audio_input_device_name: null,
      audio_input_device_hardware_id: null,
      audio_output_device_name: null,
      audio_output_device_hardware_id: null,
      video_device_name: null,
      audio_subsystem: null,
      automatic_audio_subsystem: null,
      audio_layer: null,
      audio_input_mode: null,
      automatic_audio_input_sensitivity_enabled: null,
      audio_input_sensitivity: null,
      echo_cancellation_enabled: null,
      noise_suppression_enabled: null,
      noise_cancellation_enabled: null,
      automatic_gain_control_enabled: null,
      sidechain_compression_enabled: null,
      input_volume: null,
      output_volume: null,
      audio_input_device_count: null,
      audio_output_device_count: null,
      app_hardware_acceleration_enabled: null,
      input_device_os_muted: null,
      input_device_os_volume: null,
    };
    let tmp5 = underlyingError;
    if (underlyingError == null) {
      tmp5 = null;
    }
    obj2.underlying_error = tmp5;
    let tmp6 = errorMessage;
    if (errorMessage == null) {
      tmp6 = null;
    }
    obj2.error_message = tmp6;
    let guild_id;
    if (closure_4 != null) {
      guild_id = closure_4.guild_id;
    }
    if (guild_id == null) {
      guild_id = null;
    }
    obj2.guild_id = guild_id;
    let tmp9 = channelId;
    if (channelId == null) {
      tmp9 = null;
    }
    obj2.channel_id = tmp9;
    let type;
    if (closure_4 != null) {
      type = closure_4.type;
    }
    if (type == null) {
      type = null;
    }
    obj2.channel_type = type;
    let tmp11 = rtcConnectionId;
    if (rtcConnectionId == null) {
      tmp11 = null;
    }
    obj2.rtc_connection_id = tmp11;
    if (mediaSessionId == null) {
      mediaSessionId = RTCConnectionStore.getMediaSessionId();
    }
    if (mediaSessionId == null) {
      mediaSessionId = null;
    }
    obj2.media_session_id = mediaSessionId;
    let parentMediaSessionId;
    if (rTCConnection != null) {
      parentMediaSessionId = obj3.parentMediaSessionId;
    }
    if (parentMediaSessionId == null) {
      parentMediaSessionId = null;
    }
    obj2.parent_media_session_id = parentMediaSessionId;
    let tmp15 = mediaContext;
    if (mediaContext == null) {
      tmp15 = null;
    }
    obj2.context = tmp15;
    rTCConnection = RTCConnectionStore.getRTCConnection();
    let voiceVersion;
    if (rTCConnection != null) {
      voiceVersion = rTCConnection.getVoiceVersion();
    }
    if (voiceVersion == null) {
      voiceVersion = null;
    }
    obj2.voice_backend_version = voiceVersion;
    rTCConnection1 = RTCConnectionStore.getRTCConnection();
    let rtcWorkerVersion;
    if (rTCConnection1 != null) {
      rtcWorkerVersion = rTCConnection1.getRtcWorkerVersion();
    }
    if (rtcWorkerVersion == null) {
      rtcWorkerVersion = null;
    }
    obj2.rtc_worker_backend_version = rtcWorkerVersion;
    let region = RTCRegionStore.getRegion(RTCConnectionStore.getHostname());
    if (region == null) {
      region = null;
    }
    obj2.guild_region = region;
    let hostname = RTCConnectionStore.getHostname();
    if (hostname == null) {
      hostname = null;
    }
    obj2.hostname = hostname;
    let durationSeconds;
    if (rTCConnection1 != null) {
      durationSeconds = obj7.getDurationSeconds();
    }
    if (durationSeconds == null) {
      durationSeconds = null;
    }
    obj2.duration = durationSeconds;
    let tmp21 = str;
    if (str == null) {
      tmp21 = null;
    }
    obj2.participant_type = tmp21;
    let num;
    if (inboundStats1 != null) {
      num = inboundStats1.num_frames;
    }
    if (num == null) {
      num = 0;
    }
    obj2.num_frames = num;
    let num2;
    if (inboundStats1 != null) {
      num2 = inboundStats1.num_packets;
    }
    if (num2 == null) {
      num2 = 0;
    }
    obj2.num_packets = num2;
    let num3;
    if (inboundStats1 != null) {
      num3 = inboundStats1.num_bytes;
    }
    if (num3 == null) {
      num3 = 0;
    }
    obj2.num_bytes = num3;
    if (isErrorOutbound) {
      const connectionStats = MediaEngineStatsStore.getConnectionStats(mediaEngineConnectionId);
      let tmp33 = null;
      if (null != connectionStats) {
        const outbound = connectionStats.stats.rtp.outbound;
        let found = outbound.find((type) => "video" === type.type);
        if (found == null) {
          found = null;
        }
        tmp33 = found;
      }
      let tmp26 = tmp33;
    } else {
      tmp26 = null;
      if (null != userId) {
        const connectionStats1 = MediaEngineStatsStore.getConnectionStats(mediaEngineConnectionId);
        tmp26 = null;
        if (null != connectionStats1) {
          let tmp29 = null;
          if (null != connectionStats1.stats.rtp.inbound[userId]) {
            let found1 = arr.find((type) => "video" === type.type);
            if (found1 == null) {
              found1 = null;
            }
            tmp29 = found1;
          }
          tmp26 = tmp29;
        }
      }
    }
    let num4;
    if (tmp26 != null) {
      num4 = tmp26.packetsLost;
    }
    if (num4 == null) {
      num4 = 0;
    }
    obj2.num_packets_lost = num4;
    let parseCodecTypeResult = videoCodec;
    if (videoCodec == null) {
      if (isErrorOutbound) {
        const connectionStats2 = MediaEngineStatsStore.getConnectionStats(mediaEngineConnectionId);
        let tmp43 = null;
        if (null != connectionStats2) {
          const outbound1 = connectionStats2.stats.rtp.outbound;
          let found2 = outbound1.find((type) => "video" === type.type);
          if (found2 == null) {
            found2 = null;
          }
          tmp43 = found2;
        }
        let tmp36 = tmp43;
      } else {
        tmp36 = null;
        if (null != userId) {
          const connectionStats3 = MediaEngineStatsStore.getConnectionStats(mediaEngineConnectionId);
          tmp36 = null;
          if (null != connectionStats3) {
            let tmp39 = null;
            if (null != connectionStats3.stats.rtp.inbound[userId]) {
              let found3 = arr3.find((type) => "video" === type.type);
              if (found3 == null) {
                found3 = null;
              }
              tmp39 = found3;
            }
            tmp36 = tmp39;
          }
        }
      }
      let name;
      if (tmp36 != null) {
        name = tmp36.codec.name;
      }
      parseCodecTypeResult = VideoQualityStats.parseCodecType(name);
    }
    if (parseCodecTypeResult == null) {
      parseCodecTypeResult = null;
    }
    obj2.video_codec = parseCodecTypeResult;
    let parseEncoderResult = videoEncoder;
    if (videoEncoder == null) {
      const connectionStats4 = MediaEngineStatsStore.getConnectionStats(mediaEngineConnectionId);
      let tmp51 = null;
      if (null != connectionStats4) {
        const outbound2 = connectionStats4.stats.rtp.outbound;
        let found4 = outbound2.find((type) => "video" === type.type);
        if (found4 == null) {
          found4 = null;
        }
        tmp51 = found4;
      }
      prop = undefined;
      if (tmp51 != null) {
        prop = tmp51.encoderImplementationName;
      }
      parseEncoderResult = VideoQualityStats.parseEncoder(prop);
    }
    if (parseEncoderResult == null) {
      parseEncoderResult = null;
    }
    obj2.video_encoder = parseEncoderResult;
    let parseDecoderResult = videoDecoder;
    if (videoDecoder == null) {
      let tmp57 = null;
      if (null != userId) {
        const connectionStats5 = MediaEngineStatsStore.getConnectionStats(mediaEngineConnectionId);
        tmp57 = null;
        if (null != connectionStats5) {
          let tmp58 = null;
          if (null != connectionStats5.stats.rtp.inbound[userId]) {
            let found5 = arr6.find((type) => "video" === type.type);
            if (found5 == null) {
              found5 = null;
            }
            tmp58 = found5;
          }
          tmp57 = tmp58;
        }
      }
      prop1 = undefined;
      if (tmp57 != null) {
        prop1 = tmp57.decoderImplementationName;
      }
      parseDecoderResult = VideoQualityStats.parseDecoder(prop1);
    }
    if (parseDecoderResult == null) {
      parseDecoderResult = null;
    }
    obj2.video_decoder = parseDecoderResult;
    let tmp61 = prop;
    if (prop == null) {
      tmp61 = null;
    }
    obj2.audio_capture_sample_rate_mismatch_percent = tmp61;
    const connectionStats6 = MediaEngineStatsStore.getConnectionStats(mediaEngineConnectionId);
    let currentSampleRate;
    if (connectionStats6 != null) {
      const outbound3 = connectionStats6.stats.rtp.outbound;
      const found6 = outbound3.find((type) => "audio" === type.type);
      if (found6 != null) {
        currentSampleRate = found6.currentSampleRate;
      }
    }
    if (currentSampleRate == null) {
      currentSampleRate = null;
    }
    obj2.audio_capture_processing_sample_rate = currentSampleRate;
    let processTimeUs;
    if (prop4 != null) {
      processTimeUs = tmp65.processTimeUs;
    }
    if (processTimeUs == null) {
      processTimeUs = null;
    }
    obj2.voice_processing_process_time_us = processTimeUs;
    let frameCount;
    if (prop4 != null) {
      frameCount = tmp65.frameCount;
    }
    if (frameCount == null) {
      frameCount = null;
    }
    obj2.voice_processing_frame_count = frameCount;
    let sampleRate;
    if (prop4 != null) {
      sampleRate = tmp65.sampleRate;
    }
    if (sampleRate == null) {
      sampleRate = null;
    }
    obj2.voice_processing_sample_rate = sampleRate;
    let setupCount;
    if (prop4 != null) {
      setupCount = tmp65.setupCount;
    }
    if (setupCount == null) {
      setupCount = null;
    }
    obj2.voice_processing_setup_count = setupCount;
    const WindowVisibilityVideoManager = WindowVisibilityVideoManager2.WindowVisibilityVideoManager;
    obj2.incoming_video_stopped_for_occlusion = !WindowVisibilityVideoManager.isIncomingVideoEnabled();
    if (isErrorOutbound) {
      const connectionStats7 = MediaEngineStatsStore.getConnectionStats(mediaEngineConnectionId);
      let tmp76 = null;
      if (null != connectionStats7) {
        const outbound4 = connectionStats7.stats.rtp.outbound;
        let found7 = outbound4.find((type) => "video" === type.type);
        if (found7 == null) {
          found7 = null;
        }
        tmp76 = found7;
      }
      let tmp71 = tmp76;
    } else {
      tmp71 = null;
      if (null != userId) {
        const connectionStats8 = MediaEngineStatsStore.getConnectionStats(mediaEngineConnectionId);
        tmp71 = null;
        if (null != connectionStats8) {
          let tmp73 = null;
          if (null != connectionStats8.stats.rtp.inbound[userId]) {
            let found8 = arr8.find((type) => "video" === type.type);
            if (found8 == null) {
              found8 = null;
            }
            tmp73 = found8;
          }
          tmp71 = tmp73;
        }
      }
    }
    let bitrate;
    if (tmp71 != null) {
      bitrate = tmp71.bitrate;
    }
    if (bitrate == null) {
      bitrate = null;
    }
    obj2.bitrate = bitrate;
    let tmp79 = null;
    if (isErrorOutbound) {
      const connectionStats9 = MediaEngineStatsStore.getConnectionStats(mediaEngineConnectionId);
      let tmp81 = null;
      if (null != connectionStats9) {
        const outbound5 = connectionStats9.stats.rtp.outbound;
        let found9 = outbound5.find((type) => "video" === type.type);
        if (found9 == null) {
          found9 = null;
        }
        tmp81 = found9;
      }
      let bitrateTarget;
      if (tmp81 != null) {
        bitrateTarget = tmp81.bitrateTarget;
      }
      if (bitrateTarget == null) {
        bitrateTarget = null;
      }
      tmp79 = bitrateTarget;
    }
    obj2.target_bitrate = tmp79;
    if (isErrorOutbound) {
      const connectionStats10 = MediaEngineStatsStore.getConnectionStats(mediaContext);
      let tmp91 = null;
      if (null != connectionStats10) {
        const outbound6 = connectionStats10.stats.rtp.outbound;
        let found10 = outbound6.find((type) => "video" === type.type);
        if (found10 == null) {
          found10 = null;
        }
        tmp91 = found10;
      }
      let frameRateEncode;
      if (tmp91 != null) {
        frameRateEncode = tmp91.frameRateEncode;
      }
      if (frameRateEncode == null) {
        frameRateEncode = null;
      }
      let frameRateDecode = frameRateEncode;
    } else {
      let tmp85 = null;
      if (null != userId) {
        const connectionStats11 = MediaEngineStatsStore.getConnectionStats(mediaContext);
        tmp85 = null;
        if (null != connectionStats11) {
          let tmp87 = null;
          if (null != connectionStats11.stats.rtp.inbound[userId]) {
            let found11 = arr11.find((type) => "video" === type.type);
            if (found11 == null) {
              found11 = null;
            }
            tmp87 = found11;
          }
          tmp85 = tmp87;
        }
      }
      frameRateDecode = undefined;
      if (tmp85 != null) {
        frameRateDecode = tmp85.frameRateDecode;
      }
      if (frameRateDecode == null) {
        frameRateDecode = null;
      }
    }
    if (frameRateDecode == null) {
      frameRateDecode = null;
    }
    obj2.fps = frameRateDecode;
    let tmp94 = null;
    if (mediaContext === constants.STREAM) {
      tmp94 = null;
      if (isErrorOutbound) {
        tmp94 = closure_1_24;
      }
    }
    obj2.target_fps = tmp94;
    let ownerId;
    if (decodeStreamKeyResult != null) {
      ownerId = decodeStreamKeyResult.ownerId;
    }
    if (ownerId == null) {
      ownerId = null;
    }
    obj2.sender_user_id = ownerId;
    let region1;
    if (rTCConnection != null) {
      region1 = obj3.getRegion();
    }
    if (region1 == null) {
      region1 = null;
    }
    obj2.stream_region = region1;
    let tmp97 = null;
    if (isErrorOutbound) {
      let streamSourceType;
      if (obj3 != null) {
        const analyticsContext = obj3.analyticsContext;
        if (analyticsContext != null) {
          streamSourceType = analyticsContext.streamSourceType;
        }
      }
      if (streamSourceType == null) {
        streamSourceType = null;
      }
      tmp97 = streamSourceType;
    }
    obj2.stream_source_type = tmp97;
    let numViewers;
    if (rTCConnection != null) {
      const analyticsContext2 = obj3.analyticsContext;
      if (analyticsContext2 != null) {
        numViewers = analyticsContext2.numViewers;
      }
    }
    if (numViewers == null) {
      numViewers = null;
    }
    obj2.num_stream_viewers = numViewers;
    let tmp100 = null;
    if (isErrorOutbound) {
      let tmp101 = closure_1_23;
      if (closure_1_23 == null) {
        tmp101 = null;
      }
      tmp100 = tmp101;
    }
    obj2.video_input_resolution_height = tmp100;
    let tmp102 = null;
    if (isErrorOutbound) {
      let tmp103 = closure_1_24;
      if (closure_1_24 == null) {
        tmp103 = null;
      }
      tmp102 = tmp103;
    }
    obj2.video_input_frame_rate = tmp102;
    obj2.screenshare_capture_method = getCurrentScreenshareCaptureMethod(mediaEngineConnectionId);
    let tmp104 = closure_1_25;
    if (closure_1_25 == null) {
      tmp104 = null;
    }
    obj2.share_application_name = tmp104;
    let tmp105 = closure_1_26;
    if (closure_1_26 == null) {
      tmp105 = null;
    }
    obj2.share_application_id = tmp105;
    let tmp106 = closure_1_27;
    if (closure_1_27 == null) {
      tmp106 = null;
    }
    obj2.share_application_executable = tmp106;
    let tmp107 = closure_1_28;
    if (closure_1_28 == null) {
      tmp107 = null;
    }
    obj2.share_application_distributor = tmp107;
    cpu_brand = undefined;
    if (cpu_brand != null) {
      cpu_brand = cpu_brand.cpu_brand;
    }
    if (cpu_brand == null) {
      cpu_brand = null;
    }
    obj2.cpu_brand = cpu_brand;
    let cpu_vendor;
    if (cpu_brand != null) {
      cpu_vendor = cpu_brand.cpu_vendor;
    }
    if (cpu_vendor == null) {
      cpu_vendor = null;
    }
    obj2.cpu_vendor = cpu_vendor;
    let cpu_memory;
    if (cpu_brand != null) {
      cpu_memory = cpu_brand.cpu_memory;
    }
    if (cpu_memory == null) {
      cpu_memory = null;
    }
    obj2.cpu_memory = cpu_memory;
    let gpu_brand;
    if (cpu_brand != null) {
      gpu_brand = cpu_brand.gpu_brand;
    }
    if (gpu_brand == null) {
      gpu_brand = null;
    }
    obj2.gpu_brand = gpu_brand;
    let gpu_count;
    if (cpu_brand != null) {
      gpu_count = cpu_brand.gpu_count;
    }
    if (gpu_count == null) {
      gpu_count = null;
    }
    obj2.gpu_count = gpu_count;
    let gpu_memory;
    if (cpu_brand != null) {
      gpu_memory = cpu_brand.gpu_memory;
    }
    if (gpu_memory == null) {
      gpu_memory = null;
    }
    obj2.gpu_memory = gpu_memory;
    let gpu_device_vendor_id;
    if (cpu_brand != null) {
      gpu_device_vendor_id = cpu_brand.gpu_device_vendor_id;
    }
    if (gpu_device_vendor_id == null) {
      gpu_device_vendor_id = null;
    }
    obj2.gpu_device_vendor_id = gpu_device_vendor_id;
    let gpu_device_device_id;
    if (cpu_brand != null) {
      gpu_device_device_id = cpu_brand.gpu_device_device_id;
    }
    if (gpu_device_device_id == null) {
      gpu_device_device_id = null;
    }
    obj2.gpu_device_device_id = gpu_device_device_id;
    prop2 = undefined;
    if (cpu_brand != null) {
      prop2 = cpu_brand.gpu_device_sub_sys_id;
    }
    if (prop2 == null) {
      prop2 = null;
    }
    obj2.gpu_device_sub_sys_id = prop2;
    let gpu_device_revision;
    if (cpu_brand != null) {
      gpu_device_revision = cpu_brand.gpu_device_revision;
    }
    if (gpu_device_revision == null) {
      gpu_device_revision = null;
    }
    obj2.gpu_device_revision = gpu_device_revision;
    let gpu_driver_version;
    if (cpu_brand != null) {
      gpu_driver_version = cpu_brand.gpu_driver_version;
    }
    if (gpu_driver_version == null) {
      gpu_driver_version = null;
    }
    obj2.gpu_driver_version = gpu_driver_version;
    let currentCPUUsagePercent = ProcessUtilsDefault.getCurrentCPUUsagePercent();
    if (currentCPUUsagePercent == null) {
      currentCPUUsagePercent = null;
    }
    obj2.cpu_usage = currentCPUUsagePercent;
    obj7 = rTCConnection1;
    let currentMemoryUsageKB = ProcessUtilsDefault.getCurrentMemoryUsageKB();
    if (currentMemoryUsageKB == null) {
      currentMemoryUsageKB = null;
    }
    obj2.memory_usage = currentMemoryUsageKB;
    const connectionStats12 = MediaEngineStatsStore.getConnectionStats(mediaEngineConnectionId);
    prop3 = undefined;
    if (connectionStats12 != null) {
      prop3 = connectionStats12.stats.transport.outboundBitrateEstimate;
    }
    if (prop3 == null) {
      prop3 = null;
    }
    obj2.outbound_bitrate_estimate = prop3;
    const connectionStats13 = MediaEngineStatsStore.getConnectionStats(mediaEngineConnectionId);
    prop4 = undefined;
    if (connectionStats13 != null) {
      prop4 = connectionStats13.stats.transport.inboundBitrateEstimate;
    }
    if (prop4 == null) {
      prop4 = null;
    }
    obj2.inbound_bitrate_estimate = prop4;
    obj2.hardware_enabled = MediaEngineStore.getHardwareEncoding();
    let tmp127 = audioInputDeviceName;
    if (audioInputDeviceName == null) {
      let name1;
      if (tmp2 != null) {
        name1 = tmp2.name;
      }
      tmp127 = name1;
    }
    obj2.audio_input_device_name = tmp127;
    const tmp119Result = ProcessUtilsDefault;
    if (null != audioInputDeviceName) {
      let hardwareId = prop2;
    } else if (tmp2 != null) {
      hardwareId = tmp2.hardwareId;
    }
    obj2.audio_input_device_hardware_id = sanitizeAudioDeviceHardwareIdDefault(hardwareId);
    let tmp131 = prop1;
    if (prop1 == null) {
      let name2;
      if (tmp4 != null) {
        name2 = tmp4.name;
      }
      tmp131 = name2;
    }
    obj2.audio_output_device_name = tmp131;
    const tmp119Result5 = sanitizeAudioDeviceHardwareIdDefault;
    const tmp130 = prop1;
    if (null != tmp130) {
      let hardwareId2 = prop3;
    } else if (tmp4 != null) {
      hardwareId2 = tmp4.hardwareId;
    }
    obj2.audio_output_device_hardware_id = sanitizeAudioDeviceHardwareIdDefault(hardwareId2);
    let tmp134 = videoDeviceName;
    if (videoDeviceName == null) {
      const videoDevices = MediaEngineStore.getVideoDevices();
      const tmp136 = videoDevices[MediaEngineStore.getVideoDeviceId(MediaEngineStore)];
      let name3;
      if (tmp136 != null) {
        name3 = tmp136.name;
      }
      tmp134 = name3;
    }
    obj2.video_device_name = tmp134;
    const mediaEngine = MediaEngineStore.getMediaEngine();
    obj2.audio_subsystem = mediaEngine.getAudioSubsystem();
    obj2.automatic_audio_subsystem = MediaEngineStore.getSettings().automaticAudioSubsystem;
    const mediaEngine1 = MediaEngineStore.getMediaEngine();
    obj2.audio_layer = mediaEngine1.getAudioLayer();
    obj2.audio_input_mode = MediaEngineStore.getSettings().mode;
    obj2.automatic_audio_input_sensitivity_enabled = MediaEngineStore.getSettings().modeOptions.autoThreshold;
    obj2.audio_input_sensitivity = MediaEngineStore.getSettings().modeOptions.threshold;
    obj2.echo_cancellation_enabled = MediaEngineStore.getEchoCancellation();
    obj2.noise_suppression_enabled = MediaEngineStore.getNoiseSuppression();
    obj2.noise_cancellation_enabled = MediaEngineStore.getNoiseCancellation();
    obj2.automatic_gain_control_enabled = MediaEngineStore.getAutomaticGainControl();
    obj2.sidechain_compression_enabled = MediaEngineStore.getSidechainCompression();
    obj2.input_volume = MediaEngineStore.getInputVolume();
    obj2.output_volume = MediaEngineStore.getOutputVolume();
    obj2.audio_input_device_count = Object.keys(MediaEngineStore.getInputDevices()).length;
    obj2.audio_output_device_count = Object.keys(MediaEngineStore.getOutputDevices()).length;
    const tmp119Result6 = sanitizeAudioDeviceHardwareIdDefault;
    obj2.app_hardware_acceleration_enabled = CrossPlatformNativeUtilsDefault.getAppHardwareAccelerationEnabled();
    let inputDeviceOSMuted = MediaEngineStore.getInputDeviceOSMuted();
    if (inputDeviceOSMuted == null) {
      inputDeviceOSMuted = null;
    }
    obj2.input_device_os_muted = inputDeviceOSMuted;
    let inputDeviceOSVolume = MediaEngineStore.getInputDeviceOSVolume();
    if (inputDeviceOSVolume == null) {
      inputDeviceOSVolume = null;
    }
    obj2.input_device_os_volume = inputDeviceOSVolume;
    const tmp119Result7 = CrossPlatformNativeUtilsDefault;
    AnalyticsUtilsDefault.track(AnalyticEvents.AV_ERROR_REPORTED, obj2);
    const tmp119Result8 = AnalyticsUtilsDefault;
  });
}
