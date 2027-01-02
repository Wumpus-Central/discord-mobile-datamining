// discord_common/js/packages/media-engine/native/index.tsx
import formatDefault from "../../../../../_runtime/01359_format.js";
import utils_PlatformUtils from "../../../shared/utils/PlatformUtils.tsx";
import inject from "inject.tsx";
import VideoDefault from "ui/Video.tsx";
import CameraDefault from "ui/Camera.tsx";
import MediaEngineEvent from "../MediaEngineEvent.tsx";
import pollConnectionStatsDefault from "../pollConnectionStats.tsx";
import ConnectionDefault from "Connection.tsx";
import Devices from "Devices.tsx";
import _objectWithoutProperties from "../../../../../_runtime/metro/00109__objectWithoutProperties.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import TypedEventEmitter from "../../../shared/utils/TypedEventEmitter.tsx";

require = fn;
let closure_3 = ["id", "useGraphicsCapture", "useGraphicsCaptureApiLevel"];
let Constants = fn(5603);
({
  QUEUE_METRICS_INTERVAL_MS: metroImportDefault,
  SIDECHAIN_COMPRESSION_MAX_RATIO: closure_8,
  SIDECHAIN_COMPRESSION_MAX_THRESHOLD: closure_9,
  SIDECHAIN_COMPRESSION_MIN_RATIO: closure_10,
  SIDECHAIN_COMPRESSION_MIN_THRESHOLD: closure_11,
  ProcessPriority: closure_12,
} = Constants);
Constants = fn(5626);
({
  ClipsRecordingEvent: map1,
  DEFAULT_VOLUME: closure_14,
  DeviceTypes: closure_15,
  DISABLED_DEVICE_ID: closure_16,
  Features: closure_17,
  MediaEngineContextTypes: closure_18,
  NativeFeatures: closure_19,
  WATCHDOG_TIMEOUT_MS: closure_20,
} = Constants);
class MediaEngineNative extends tmp4 {
  constructor() {
    closure_0 = undefined;
    obj = new MediaEngineNative(tmp9, tmp8, tmp7, tmp6, tmp5, tmp4, tmp3, tmp2, tmp);
    closure_0 = obj;
    closure_129_0 = obj;
    tmp11 = closure_2;
    tmp10 = c1;
    obj.Video = c1(closure_2[6]);
    obj.Camera = c1(closure_2[7]);
    obj.audioInputDeviceId = DISABLED_DEVICE_ID;
    obj.audioOutputDeviceId = DISABLED_DEVICE_ID;
    obj.videoInputDeviceId = DISABLED_DEVICE_ID;
    set = new Set();
    obj.connections = set;
    obj.lastVoiceActivity = -1;
    obj.audioSubsystem = "standard";
    obj.audioLayer = "";
    obj.deviceChangeGeneration = 0;
    obj.consecutiveWatchdogFailures = 0;
    obj.codecSurvey = null;
    obj.clipsRecordingEventContext = { id: "", soundshareId: 0, applicationName: "" };
    obj.clipsRecordingEventHandlerRegistered = false;
    tmp13 = closure_0;
    logger1 = new closure_0(closure_2[8]).Logger("MediaEngineNative");
    obj.logger = logger1;
    obj.handleDeviceChange = function handleDeviceChange() {
      if (items === undefined) {
        items = [];
      }
      let items1 = items;
      if (items === undefined) {
        items1 = [];
      }
      let items2 = items;
      if (items === undefined) {
        items2 = [];
      }
      obj.deviceChangeGeneration = obj.deviceChangeGeneration + 1;
      obj = Devices;
      const sanitizeDevicesResult = obj.sanitizeDevices(constants2.AUDIO_INPUT, items);
      const sanitizeDevicesResult1 = Devices.sanitizeDevices(constants2.AUDIO_OUTPUT, items1);
      obj.emit(
        MediaEngineEvent.MediaEngineEvent.DeviceChange,
        sanitizeDevicesResult,
        sanitizeDevicesResult1,
        Devices.sanitizeDevices(constants2.VIDEO_INPUT, items2),
      );
    };
    obj.handleVolumeChange = function handleVolumeChange(arg0, arg1) {
      obj.emit(MediaEngineEvent.MediaEngineEvent.VolumeChange, arg0 * gesture, arg1 * gesture);
    };
    obj.handleVoiceActivity = function handleVoiceActivity(arg0, arg1) {
      const timestamp = Date.now();
      let tmp4 = obj.listenerCount(MediaEngineEvent.MediaEngineEvent.VoiceActivity) > 0;
      if (tmp4) {
        let tmp5 = -1 === obj.lastVoiceActivity;
        if (!tmp5) {
          const _Date = Date;
          tmp5 = Date.now() - obj.lastVoiceActivity > 20;
        }
        tmp4 = tmp5;
      }
      if (tmp4) {
        obj.lastVoiceActivity = timestamp;
        obj.emit(MediaEngineEvent.MediaEngineEvent.VoiceActivity, arg0, arg1);
      }
    };
    obj.handleActiveSinksChange = function handleActiveSinksChange(arg0, arg1) {
      closure_0 = arg0;
      closure_1 = arg1;
      const connections = obj.connections;
      const item = connections.forEach((setHasActiveVideoOutputSink) =>
        setHasActiveVideoOutputSink.setHasActiveVideoOutputSink(
          closure_0,
          closure_1,
          "MediaEngineNative.handleActiveSinksChange",
        ),
      );
    };
    obj.handleNewListener = function handleNewListener(arg0) {
      if (MediaEngineEvent.MediaEngineEvent.VoiceActivity === arg0) {
        if (null != tmpResult.getVoiceEngine().setEmitVADLevel2) {
          const voiceEngine = inject.getVoiceEngine();
          voiceEngine.setEmitVADLevel2(true);
          const tmpResult3 = inject;
        } else {
          const voiceEngine1 = inject.getVoiceEngine();
          voiceEngine1.setEmitVADLevel(true, false, {});
          const tmpResult4 = inject;
        }
        tmpResult = inject;
      } else if (MediaEngineEvent.MediaEngineEvent.DeviceChange === arg0) {
        obj.emitCurrentDevices(obj.deviceChangeGeneration);
      }
    };
    obj.handleRemoveListener = function handleRemoveListener(arg0) {
      if (arg0 === MediaEngineEvent.MediaEngineEvent.VoiceActivity) {
        if (null != tmpResult.getVoiceEngine().setEmitVADLevel2) {
          const voiceEngine = inject.getVoiceEngine();
          voiceEngine.setEmitVADLevel2(obj.listenerCount(MediaEngineEvent.MediaEngineEvent.VoiceActivity) > 0);
          const tmpResult3 = inject;
        } else {
          const voiceEngine1 = inject.getVoiceEngine();
          voiceEngine1.setEmitVADLevel(
            obj.listenerCount(MediaEngineEvent.MediaEngineEvent.VoiceActivity) > 0,
            false,
            {},
          );
          const tmpResult4 = inject;
        }
        tmpResult = inject;
      }
    };
    obj.handleVideoInputInitialization = function handleVideoInputInitialization(arg0) {
      obj.emit(MediaEngineEvent.MediaEngineEvent.VideoInputInitialized, arg0);
    };
    obj.handleAudioInputInitialization = function handleAudioInputInitialization(arg0) {
      obj.emit(MediaEngineEvent.MediaEngineEvent.AudioInputInitialized, arg0);
    };
    obj.handleNativeScreenSharePickerUpdate = function handleNativeScreenSharePickerUpdate(arg0, arg1) {
      obj.emit(MediaEngineEvent.MediaEngineEvent.NativeScreenSharePickerUpdate, arg0, arg1);
    };
    obj.handleNativeScreenSharePickerCancel = function handleNativeScreenSharePickerCancel(arg0) {
      obj.emit(MediaEngineEvent.MediaEngineEvent.NativeScreenSharePickerCancel, arg0);
    };
    obj.handleNativeScreenSharePickerError = function handleNativeScreenSharePickerError(arg0) {
      obj.emit(MediaEngineEvent.MediaEngineEvent.NativeScreenSharePickerError, arg0);
    };
    obj.handleAudioDeviceModuleErrorCallback = function handleAudioDeviceModuleErrorCallback(arg0, arg1, arg2) {
      if (-100 !== arg0) {
        const AudioDeviceModuleError = MediaEngineEvent.MediaEngineEvent.AudioDeviceModuleError;
        let tmp6 = null;
        if (null != arg2) {
          tmp6 = null;
          if ("" !== arg2) {
            tmp6 = arg2;
          }
        }
        obj.emit(AudioDeviceModuleError, "RustAudioDeviceModule", arg0, arg1, tmp6);
      }
    };
    obj.handleVideoCodecErrorCallback = function handleVideoCodecErrorCallback(arg0) {
      obj.emit(MediaEngineEvent.MediaEngineEvent.VideoCodecError, arg0);
    };
    obj.handleVoiceProcessingErrorCallback = function handleVoiceProcessingErrorCallback(arg0) {
      obj.emit(MediaEngineEvent.MediaEngineEvent.VoiceProcessingError, arg0);
    };
    obj.handleVideoFilterErrorCallback = function handleVideoFilterErrorCallback(arg0, arg1) {
      obj.emit(MediaEngineEvent.MediaEngineEvent.VideoFilterError, arg0, arg1);
    };
    obj.handleSpatialAudioStatusCallback = function handleSpatialAudioStatusCallback(arg0) {
      obj.emit(MediaEngineEvent.MediaEngineEvent.SpatialAudioStatus, arg0);
    };
    obj.handleSystemMicrophoneModeChangeCallback = function handleSystemMicrophoneModeChangeCallback(arg0) {
      obj.emit(MediaEngineEvent.MediaEngineEvent.SystemMicrophoneModeChange, arg0);
    };
    obj.handleDeviceHardwareMutedChange = function handleDeviceHardwareMutedChange(arg0, arg1) {
      obj.emit(MediaEngineEvent.MediaEngineEvent.DeviceHardwareMutedChange, arg0, arg1);
    };
    logger = obj.logger;
    enableNativeLoggerResult = logger.enableNativeLogger(true);
    obj2 = closure_0(closure_2[9]);
    voiceEngine = obj2.getVoiceEngine();
    result = voiceEngine.setDeviceChangeCallback(obj.handleDeviceChange);
    result1 = voiceEngine.setVolumeChangeCallback(obj.handleVolumeChange);
    setOnVoiceCallbackResult = voiceEngine.setOnVoiceCallback(obj.handleVoiceActivity);
    setVideoInputInitializationCallback = voiceEngine.setVideoInputInitializationCallback;
    if (setVideoInputInitializationCallback != null) {
      result2 = setVideoInputInitializationCallback(obj.handleVideoInputInitialization);
    }
    setAudioInputInitializationCallback = voiceEngine.setAudioInputInitializationCallback;
    if (setAudioInputInitializationCallback != null) {
      result3 = setAudioInputInitializationCallback(obj.handleAudioInputInitialization);
    }
    setAudioDeviceModuleErrorCallback = voiceEngine.setAudioDeviceModuleErrorCallback;
    if (setAudioDeviceModuleErrorCallback != null) {
      result4 = setAudioDeviceModuleErrorCallback(obj.handleAudioDeviceModuleErrorCallback);
    }
    setTransportOptionsResult = voiceEngine.setTransportOptions({ idleJitterBufferFlush: true, ducking: false });
    setNativeScreenSharePickerCallbacks = voiceEngine.setNativeScreenSharePickerCallbacks;
    if (setNativeScreenSharePickerCallbacks != null) {
      result5 = setNativeScreenSharePickerCallbacks(
        obj.handleNativeScreenSharePickerUpdate,
        obj.handleNativeScreenSharePickerCancel,
        obj.handleNativeScreenSharePickerError,
      );
    }
    setVideoCodecErrorCallback = voiceEngine.setVideoCodecErrorCallback;
    if (setVideoCodecErrorCallback != null) {
      result6 = setVideoCodecErrorCallback(obj.handleVideoCodecErrorCallback);
    }
    setVoiceProcessingErrorCallback = voiceEngine.setVoiceProcessingErrorCallback;
    if (setVoiceProcessingErrorCallback != null) {
      result7 = setVoiceProcessingErrorCallback(obj.handleVoiceProcessingErrorCallback);
    }
    setVideoFilterErrorCallback = voiceEngine.setVideoFilterErrorCallback;
    if (setVideoFilterErrorCallback != null) {
      result8 = setVideoFilterErrorCallback(obj.handleVideoFilterErrorCallback);
    }
    setSpatialAudioStatusCallback = voiceEngine.setSpatialAudioStatusCallback;
    if (setSpatialAudioStatusCallback != null) {
      result9 = setSpatialAudioStatusCallback(obj.handleSpatialAudioStatusCallback);
    }
    setSystemMicrophoneModeChangeCallback = voiceEngine.setSystemMicrophoneModeChangeCallback;
    if (setSystemMicrophoneModeChangeCallback != null) {
      result10 = setSystemMicrophoneModeChangeCallback(obj.handleSystemMicrophoneModeChangeCallback);
    }
    onResult = obj.on("removeListener", obj.handleRemoveListener);
    onResult1 = obj.on("newListener", obj.handleNewListener);
    tmp13Result = tmp13(tmp11[9]);
    if (null != tmp13Result.getVoiceEngine().getAudioSubsystem) {
      tmp13Result1 = tmp13(tmp11[9]);
      voiceEngine1 = tmp13Result1.getVoiceEngine();
      audioSubsystem = voiceEngine1.getAudioSubsystem((audioSubsystem, audioLayer) => {
        obj.audioSubsystem = audioSubsystem;
        obj.audioLayer = audioLayer;
      });
    }
    if (null != voiceEngine.pingVoiceThread) {
      watchdogTickResult = obj.watchdogTick();
    }
    if (null != voiceEngine.setActiveSinksChangeCallback) {
      result11 = voiceEngine.setActiveSinksChangeCallback(obj.handleActiveSinksChange);
    }
    setClipsV3Enabled = voiceEngine.setClipsV3Enabled;
    if (setClipsV3Enabled != null) {
      setClipsV3EnabledResult = setClipsV3Enabled(true);
    }
    setOnClipsMlDetection = voiceEngine.setOnClipsMlDetection;
    if (setOnClipsMlDetection != null) {
      result12 = setOnClipsMlDetection((arg0) => {
        if (arg0.length > 0) {
          obj.emit(MediaEngineEvent.MediaEngineEvent.ClipsMlDetection, arg0);
        }
      });
    }
    tmp36 = tmp10(tmp11[11])(obj);
    closure_130_0 = obj;
    pollMetrics = function pollMetrics() {
      const self = this;
      const apply = closure_3.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    closure_130_2 = pollMetrics;
    closure_130_3 = async function _pollMetrics() {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "Icon", done: null };
        }
      } else {
        try {
          c3 = 2;
          if (0 === dependencyMap) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_1 = tmp4;
              const v0 = 0;
              let voiceEngine;
              closure_128_1 = undefined;
              if (importDefault) {
                c3 = 3;
              } else {
                voiceEngine = v0(2142).getVoiceEngine();
                const promise = new Promise((arg0) => {
                  closure_0 = arg0;
                  pollQueueMetrics = pollQueueMetrics.pollQueueMetrics;
                  if (pollQueueMetrics != null) {
                    pollQueueMetrics((arg0) => {
                      closure_0(arg0);
                    });
                  }
                });
                dependencyMap = 1;
                c3 = 1;
                const obj5 = { value: promise, done: false };
                return obj5;
              }
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_128_1 = value;
            closure_128_1.periodMs = periodMs;
            closure_129_0.emit(v0(5633).MediaEngineEvent.VoiceQueueMetrics, closure_128_1);
            const _setTimeout = setTimeout;
            const timerId = setTimeout(closure_129_2, periodMs);
          }
          c3 = 3;
          obj = { value, done: true };
          return obj;
        } catch (tmp24) {
          c3 = tmp;
          throw tmp24;
        }
      }
    };
    closure_130_1 = false;
    onResult2 = obj.on(tmp13(tmp11[10]).MediaEngineEvent.Destroy, () => {
      c1 = true;
      return true;
    });
    timerId = setTimeout(pollMetrics, QUEUE_METRICS_INTERVAL_MS);
    return obj;
  }
}
const prototype = MediaEngineNative.prototype;
prototype["destroy"] = function destroy() {
  this.eachConnection((destroy) => destroy.destroy());
  this.emit(MediaEngineEvent.MediaEngineEvent.Destroy);
  this.removeAllListeners();
};
prototype["interact"] = function interact() {};
MediaEngineNative["supported"] = function supported() {
  return inject.supported();
};
prototype["supported"] = function supported() {
  return true;
};
prototype["supports"] = function supports(arg0) {
  if (constants3.LEGACY_AUDIO_SUBSYSTEM === arg0) {
    return inject.supportsFeature(constants5.VOICE_LEGACY_SUBSYSTEM);
  } else if (constants3.EXPERIMENTAL_AUDIO_SUBSYSTEM === arg0) {
    return inject.supportsFeature(constants5.VOICE_EXPERIMENTAL_SUBSYSTEM);
  } else if (constants3.AUTOMATIC_AUDIO_SUBSYSTEM === arg0) {
    return inject.supportsFeature(constants5.VOICE_AUTOMATIC_SUBSYSTEM);
  } else if (constants3.AUDIO_SUBSYSTEM_DEFERRED_SWITCH === arg0) {
    return inject.supportsFeature(constants5.VOICE_SUBSYSTEM_DEFERRED_SWITCH);
  } else if (constants3.AUDIO_BYPASS_SYSTEM_INPUT_PROCESSING === arg0) {
    return inject.supportsFeature(constants5.VOICE_BYPASS_SYSTEM_AUDIO_INPUT_PROCESSING);
  } else if (constants3.DEBUG_LOGGING === arg0) {
    return inject.supportsFeature(constants5.DEBUG_LOGGING);
  } else if (constants3.SOUNDSHARE === arg0) {
    return inject.supportsFeature(constants5.SOUNDSHARE);
  } else if (constants3.SCREEN_SOUNDSHARE === arg0) {
    return inject.supportsFeature(constants5.SCREEN_SOUNDSHARE);
  } else if (constants3.ELEVATED_HOOK === arg0) {
    return inject.supportsFeature(constants5.ELEVATED_HOOK);
  } else if (constants3.LOOPBACK === arg0) {
    return inject.supportsFeature(constants5.LOOPBACK);
  } else if (constants3.WUMPUS_VIDEO === arg0) {
    return inject.supportsFeature(constants5.WUMPUS_VIDEO);
  } else if (constants3.HYBRID_VIDEO === arg0) {
    return inject.supportsFeature(constants5.HYBRID_VIDEO);
  } else {
    if (constants3.ATTENUATION !== arg0) {
      if (constants3.VIDEO_HOOK !== arg0) {
        if (constants3.EXPERIMENTAL_SOUNDSHARE === arg0) {
          return inject.supportsFeature(constants5.SOUNDSHARE_LOOPBACK);
        } else if (constants3.REMOTE_LOCUS_NETWORK_CONTROL === arg0) {
          return inject.supportsFeature(constants5.REMOTE_LOCUS_NETWORK_CONTROL);
        } else if (constants3.SCREEN_PREVIEWS === arg0) {
          return inject.supportsFeature(constants5.SCREEN_PREVIEWS);
        } else if (constants3.CLIPS === arg0) {
          return inject.supportsFeature(constants5.CLIPS);
        } else if (constants3.CLIPS_RECORDING_READY_EVENTS === arg0) {
          return inject.supportsFeature(constants5.CLIPS_RECORDING_READY_EVENTS);
        } else if (constants3.UNIFIED_CAPTURE_BROKER === arg0) {
          return inject.supportsFeature(constants5.UNIFIED_CAPTURE_BROKER);
        } else if (constants3.CONJURE_SNAPSHOT === arg0) {
          return inject.supportsFeature(constants5.CONJURE_SNAPSHOT);
        } else if (constants3.MICROPHONE_STREAM === arg0) {
          return inject.supportsFeature(constants5.MICROPHONE_STREAM);
        } else if (constants3.WINDOW_PREVIEWS === arg0) {
          return inject.supportsFeature(constants5.WINDOW_PREVIEWS);
        } else if (constants3.AUDIO_DEBUG_STATE === arg0) {
          return inject.supportsFeature(constants5.AUDIO_DEBUG_STATE);
        } else if (constants3.CONNECTION_REPLAY === arg0) {
          return inject.supportsFeature(constants5.CONNECTION_REPLAY);
        } else if (constants3.SIMULCAST === arg0) {
          let supportsFeatureResult = inject.supportsFeature(constants5.SIMULCAST);
          if (supportsFeatureResult) {
            supportsFeatureResult = inject.supportsFeature(constants5.SIMULCAST_BUGFIX);
            const tmp67Result = inject;
          }
          return supportsFeatureResult;
        } else if (constants3.RTC_REGION_RANKING === arg0) {
          return inject.supportsFeature(constants5.RTC_REGION_RANKING);
        } else if (constants3.ELECTRON_VIDEO === arg0) {
          return inject.supportsFeature(constants5.ELECTRON_VIDEO);
        } else if (constants3.MEDIAPIPE === arg0) {
          return inject.supportsFeature(constants5.MEDIAPIPE);
        } else if (constants3.VIDEO_BACKGROUND_FILTER === arg0) {
          let isDesktopResult = utils_PlatformUtils.isDesktop();
          if (isDesktopResult) {
            isDesktopResult = inject.supportsFeature(constants5.MEDIAPIPE);
            const tmp53Result = inject;
          }
          if (!isDesktopResult) {
            isDesktopResult = inject.supportsFeature(constants5.VIDEO_BACKGROUND_FILTER);
            const tmp53Result2 = inject;
          }
          return isDesktopResult;
        } else if (constants3.FIXED_KEYFRAME_INTERVAL === arg0) {
          return inject.supportsFeature(constants5.FIXED_KEYFRAME_INTERVAL);
        } else if (constants3.FIRST_FRAME_CALLBACK === arg0) {
          return inject.supportsFeature(constants5.FIRST_FRAME_CALLBACK);
        } else if (constants3.REMOTE_USER_MULTI_STREAM === arg0) {
          return inject.supportsFeature(constants5.REMOTE_USER_MULTI_STREAM);
        } else if (constants3.IMAGE_QUALITY_MEASUREMENT === arg0) {
          return inject.supportsFeature(constants5.IMAGE_QUALITY_MEASUREMENT);
        } else if (constants3.GO_LIVE_HARDWARE === arg0) {
          return inject.supportsFeature(constants5.GO_LIVE_HARDWARE);
        } else if (constants3.SCREEN_CAPTURE_KIT === arg0) {
          return inject.supportsFeature(constants5.SCREEN_CAPTURE_KIT);
        } else if (constants3.NATIVE_SCREENSHARE_PICKER === arg0) {
          return inject.supportsFeature(constants5.NATIVE_SCREENSHARE_PICKER);
        } else if (constants3.DAVE_PAIRWISE_FINGERPRINT === arg0) {
          return inject.supportsFeature(constants5.DAVE_PAIRWISE_FINGERPRINT);
        } else if (constants3.OFFLOAD_ADM_CONTROLS === arg0) {
          return inject.supportsFeature(constants5.OFFLOAD_ADM_CONTROLS);
        } else if (constants3.VAAPI === arg0) {
          return inject.supportsFeature(constants5.VAAPI);
        } else if (constants3.GAMESCOPE_CAPTURE === arg0) {
          return inject.supportsFeature(constants5.GAMESCOPE_CAPTURE);
        } else if (constants3.ASYNC_VIDEO_INPUT_DEVICE_INIT === arg0) {
          return inject.supportsFeature(constants5.ASYNC_VIDEO_INPUT_DEVICE_INIT);
        } else if (constants3.PORT_AWARE_LATENCY_TESTING === arg0) {
          return inject.supportsFeature(constants5.PORT_AWARE_LATENCY_TESTING);
        } else if (constants3.SPATIAL_AUDIO === arg0) {
          return inject.supportsFeature(constants5.SPATIAL_AUDIO);
        } else if (constants3.KRISP_NATIVE_ERROR === arg0) {
          return inject.supportsFeature(constants5.KRISP_NATIVE_ERROR);
        } else if (constants3.UDP_ENDPOINT_UPDATE === arg0) {
          return inject.supportsFeature(constants5.UDP_ENDPOINT_UPDATE);
        } else if (constants3.ACTIVITY_CAPTURE === arg0) {
          return inject.supportsFeature(constants5.ACTIVITY_CAPTURE);
        } else {
          if (constants3.DIAGNOSTICS !== arg0) {
            if (constants3.NATIVE_PING !== arg0) {
              if (constants3.AUTOMATIC_VAD !== arg0) {
                if (constants3.AUDIO_INPUT_DEVICE !== arg0) {
                  if (constants3.AUDIO_OUTPUT_DEVICE !== arg0) {
                    if (constants3.QOS !== arg0) {
                      if (constants3.VOICE_PROCESSING !== arg0) {
                        if (constants3.AUTO_ENABLE !== arg0) {
                          if (constants3.VIDEO !== arg0) {
                            if (constants3.DESKTOP_CAPTURE !== arg0) {
                              if (constants3.DESKTOP_CAPTURE_FORMAT !== arg0) {
                                if (constants3.DESKTOP_CAPTURE_APPLICATIONS !== arg0) {
                                  if (constants3.VOICE_PANNING !== arg0) {
                                    if (constants3.AEC_DUMP !== arg0) {
                                      if (constants3.DISABLE_VIDEO !== arg0) {
                                        if (constants3.SAMPLE_PLAYBACK !== arg0) {
                                          if (constants3.NOISE_SUPPRESSION !== arg0) {
                                            if (constants3.AUTOMATIC_GAIN_CONTROL !== arg0) {
                                              if (constants3.SIDECHAIN_COMPRESSION !== arg0) {
                                                return false;
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          return true;
        }
      }
    }
    const tmp106 = formatDefault;
    let family;
    if (tmp106 != null) {
      const os = tmp106.os;
      if (os != null) {
        family = os.family;
      }
    }
    let isMatch = null != family;
    if (isMatch) {
      isMatch = /^win/i.test(formatDefault.os.family);
      const obj37 = /^win/i;
    }
    return isMatch;
  }
};
prototype["connect"] = function connect(arg0, arg1, videoSupported) {
  const self = this;
  if (!obj.supportsFeature(constants5.EXPERIMENT_CONFIG)) {
    videoSupported.experiments = undefined;
  }
  obj = obj3(2142);
  let flag = videoSupported.videoSupported;
  if (flag == null) {
    flag = true;
  }
  if (flag) {
    flag = self.supports(constants3.VIDEO);
  }
  obj3 = self(5636).create(arg0, arg1, videoSupported, flag);
  obj3.on(obj3(5641).BaseConnectionEvent.Destroy, (arg0) => {
    const connections = self.connections;
    connections.delete(arg0);
    if (self.connectionsEmpty()) {
      inject.setProcessPriority(constants.NORMAL);
      const voiceEngine = inject.getVoiceEngine();
      const setNativeThreadsPriority = voiceEngine.setNativeThreadsPriority;
      if (setNativeThreadsPriority != null) {
        const result = setNativeThreadsPriority(0);
      }
    }
  });
  obj3.on(obj3(5641).BaseConnectionEvent.Connected, () => {
    obj3.setVideoBroadcast(self.shouldConnectionBroadcastVideo(obj3));
  });
  obj3.on(obj3(5641).BaseConnectionEvent.Silence, (arg0) => {
    self.emit(MediaEngineEvent.MediaEngineEvent.Silence, arg0);
  });
  let connections = self.connections;
  connections.add(obj3);
  let obj2 = self(5636);
  let HIGH = videoSupported.processPriority;
  if (HIGH == null) {
    HIGH = constants.HIGH;
  }
  obj3(2142).setProcessPriority(HIGH);
  if (null != videoSupported.threadPriorityConfiguration) {
    let voiceEngine = tmp(2142).getVoiceEngine();
    let setNativeThreadsPriority = voiceEngine.setNativeThreadsPriority;
    if (setNativeThreadsPriority != null) {
      let result = setNativeThreadsPriority(videoSupported.threadPriorityConfiguration);
    }
    const tmpResult2 = tmp(2142);
  }
  self.emit(obj3(5633).MediaEngineEvent.Connection, obj3);
  return obj3;
};
prototype["shouldConnectionBroadcastVideo"] = function shouldConnectionBroadcastVideo(context) {
  let hasDesktopSourceResult = context.context === constants4.DEFAULT;
  if (hasDesktopSourceResult) {
    const self = this;
    hasDesktopSourceResult = this.videoInputDeviceId !== closure_1_16;
  }
  if (!hasDesktopSourceResult) {
    hasDesktopSourceResult = context.hasDesktopSource();
  }
  return hasDesktopSourceResult;
};
prototype["eachConnection"] = function eachConnection(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  const connections = this.connections;
  const item = connections.forEach((context) => {
    if (!tmp2) {
      closure_0(context);
    }
    tmp2 = null != closure_1 && context.context !== tmp;
  });
};
prototype["enable"] = function enable() {
  return Promise.resolve();
};
prototype["setAudioMixerOptions"] = function setAudioMixerOptions(audioMixerOptions) {
  if (obj.supportsFeature(constants5.SPATIAL_AUDIO)) {
    const voiceEngine = inject.getVoiceEngine();
    const obj2 = { audioMixerOptions };
    voiceEngine.setTransportOptions(obj2);
    const tmpResult = inject;
  }
  obj = inject;
};
prototype["getSpatialAudioHrtfFiles"] = function getSpatialAudioHrtfFiles() {
  if (obj.supportsFeature(constants5.SPATIAL_AUDIO)) {
    const voiceEngine = inject.getVoiceEngine();
    const getSpatialAudioHrtfFiles = voiceEngine.getSpatialAudioHrtfFiles;
    let spatialAudioHrtfFiles;
    if (getSpatialAudioHrtfFiles != null) {
      spatialAudioHrtfFiles = getSpatialAudioHrtfFiles();
    }
    if (spatialAudioHrtfFiles == null) {
      const obj2 = { directory: null, files: [] };
      spatialAudioHrtfFiles = obj2;
    }
    let obj3 = spatialAudioHrtfFiles;
    const tmpResult = inject;
  } else {
    obj3 = { directory: null, files: [] };
  }
  return obj3;
};
prototype["getSpatialAudioVersion"] = function getSpatialAudioVersion() {
  const voiceEngine = inject.getVoiceEngine();
  const getSpatialAudioVersion = voiceEngine.getSpatialAudioVersion;
  let num;
  if (getSpatialAudioVersion != null) {
    num = getSpatialAudioVersion();
  }
  if (num == null) {
    num = 0;
  }
  return num;
};
prototype["getSpatialAudioStats"] = function getSpatialAudioStats() {
  let flag = arg0;
  if (arg0 === undefined) {
    flag = true;
  }
  return new Promise((fn) => {
    closure_0 = fn;
    const voiceEngine = inject.getVoiceEngine();
    if (obj3.supportsFeature(constants5.SPATIAL_AUDIO)) {
      if (null != voiceEngine.getSpatialAudioStats) {
        const spatialAudioStats = voiceEngine.getSpatialAudioStats((arg0) => {
          try {
            const _JSON = JSON;
            closure_0(JSON.parse(arg0));
          } catch (err) {
            closure_0(null);
          }
        }, flag);
      }
    }
    fn(null);
    obj3 = inject;
  });
};
prototype["setAudioInputBypassSystemProcessing"] = function setAudioInputBypassSystemProcessing(
  bypassSystemProcessing,
) {
  const voiceEngine = inject.getVoiceEngine();
  voiceEngine.setTransportOptions({ bypassSystemProcessing });
};
prototype["setAudioOutputBufferDurationMs"] = function setAudioOutputBufferDurationMs(windowsOutputBufferDurationMs) {
  const voiceEngine = inject.getVoiceEngine();
  voiceEngine.setTransportOptions({ windowsOutputBufferDurationMs });
};
prototype["setInputVolume"] = function setInputVolume(arg0) {
  let tmp = arg0;
  const voiceEngine = inject.getVoiceEngine();
  if (arg0 == null) {
    tmp = gesture;
  }
  voiceEngine.setInputVolume(tmp / gesture);
};
prototype["setOutputVolume"] = function setOutputVolume(arg0) {
  let tmp = arg0;
  const voiceEngine = inject.getVoiceEngine();
  if (arg0 == null) {
    tmp = gesture;
  }
  voiceEngine.setOutputVolume(tmp / gesture);
};
prototype["getAudioInputDevices"] = function getAudioInputDevices() {
  return Devices.getAudioInputDevices();
};
prototype["getNoiseCancellationStats"] = function getNoiseCancellationStats() {
  return new Promise((fn) => {
    closure_0 = fn;
    const voiceEngine = require("inject").getVoiceEngine();
    if (null != voiceEngine.getNoiseCancellationStats) {
      const noiseCancellationStats = voiceEngine.getNoiseCancellationStats((arg0) => closure_0(JSON.parse(arg0)));
    } else {
      fn(null);
    }
  });
};
prototype["setNoiseCancellationEnableStats"] = function setNoiseCancellationEnableStats(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  const setNoiseCancellationEnableStats = voiceEngine.setNoiseCancellationEnableStats;
  if (setNoiseCancellationEnableStats != null) {
    const result = setNoiseCancellationEnableStats(arg0);
  }
};
prototype["setAudioInputDevice"] = function setAudioInputDevice(audioInputDeviceId) {
  const self = this;
  this.audioInputDeviceId = audioInputDeviceId;
  if (obj.supportsFeature(constants5.SET_AUDIO_DEVICE_BY_ID)) {
    const voiceEngine = inject.getVoiceEngine();
    voiceEngine.setInputDevice(audioInputDeviceId);
    const tmpResult = inject;
  } else {
    const result = self.setAudioInputDeviceByIndex(audioInputDeviceId);
  }
  self.emit(
    MediaEngineEvent.MediaEngineEvent.SelectedDeviceChange,
    constants2.AUDIO_INPUT,
    this.audioInputDeviceId,
    audioInputDeviceId,
  );
  obj = inject;
};
prototype["setAudioInputDeviceByIndex"] = function setAudioInputDeviceByIndex(audioInputDeviceId) {
  return (async () => {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "Icon", done: null };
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
            closure_1 = tmp2;
            closure_129_0 = undefined;
            closure_129_1 = undefined;
            c3 = 1;
            c4 = 1;
            const obj5 = { value: audioInputDeviceId(tmp5[16]).getAudioInputDevices(), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_129_0 = value;
          const found = closure_129_0.find((id) => id.id === closure_1_0);
          audioInputDeviceId = found;
          if (found == null) {
            audioInputDeviceId = closure_129_0[0];
          }
          closure_129_1 = audioInputDeviceId;
          if (null != closure_129_1) {
            const voiceEngine = audioInputDeviceId(tmp5[9]).getVoiceEngine();
            voiceEngine.setInputDevice(closure_129_1.index);
            const obj = audioInputDeviceId(tmp5[9]);
          }
          c4 = 3;
          return { value: "Icon", done: null };
        }
      } catch (tmp19) {
        c4 = tmp;
        throw tmp19;
      }
    }
  })();
};
prototype["getAudioOutputDevices"] = function getAudioOutputDevices() {
  return Devices.getAudioOutputDevices();
};
prototype["setAudioOutputDevice"] = function setAudioOutputDevice(audioOutputDeviceId) {
  const self = this;
  this.audioOutputDeviceId = audioOutputDeviceId;
  if (obj.supportsFeature(constants5.SET_AUDIO_DEVICE_BY_ID)) {
    const voiceEngine = inject.getVoiceEngine();
    voiceEngine.setOutputDevice(audioOutputDeviceId);
    const tmpResult = inject;
  } else {
    const result = self.setAudioOutputDeviceByIndex(audioOutputDeviceId);
  }
  self.emit(
    MediaEngineEvent.MediaEngineEvent.SelectedDeviceChange,
    constants2.AUDIO_OUTPUT,
    this.audioOutputDeviceId,
    audioOutputDeviceId,
  );
  obj = inject;
};
prototype["setAudioOutputDeviceByIndex"] = function setAudioOutputDeviceByIndex(audioOutputDeviceId) {
  return (async () => {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "Icon", done: null };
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
            closure_1 = tmp2;
            closure_129_0 = undefined;
            closure_129_1 = undefined;
            c3 = 1;
            c4 = 1;
            const obj5 = { value: audioOutputDeviceId(tmp5[16]).getAudioOutputDevices(), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_129_0 = value;
          const found = closure_129_0.find((id) => id.id === closure_1_0);
          audioOutputDeviceId = found;
          if (found == null) {
            audioOutputDeviceId = closure_129_0[0];
          }
          closure_129_1 = audioOutputDeviceId;
          if (null != closure_129_1) {
            const voiceEngine = audioOutputDeviceId(tmp5[9]).getVoiceEngine();
            voiceEngine.setOutputDevice(closure_129_1.index);
            const obj = audioOutputDeviceId(tmp5[9]);
          }
          c4 = 3;
          return { value: "Icon", done: null };
        }
      } catch (tmp19) {
        c4 = tmp;
        throw tmp19;
      }
    }
  })();
};
prototype["getVideoInputDevices"] = function getVideoInputDevices() {
  return Devices.getVideoInputDevices();
};
prototype["setVideoInputDevice"] = function setVideoInputDevice(arg0) {
  closure_0 = arg0;
  const self = this;
  return (async () => {
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "Icon", done: null };
      }
    } else {
      try {
        c3 = 2;
        if (0 === dependencyMap) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_1 = tmp5;
            closure_128_0 = undefined;
            closure_128_1 = undefined;
            closure_128_2 = undefined;
            dependencyMap = 1;
            c3 = 1;
            const obj5 = { value: self.getVideoInputDevices(), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_128_0 = value.find((id) => id.id === closure_1_0);
          let forEach = null;
          if (null != closure_128_0) {
            let id = closure_128_0.id;
          } else {
            id = closure_1_16;
          }
          closure_128_1 = id;
          if (closure_128_1 === closure_129_1.videoInputDeviceId) {
            c3 = 3;
            return { value: "Icon", done: null };
          } else {
            closure_129_1.videoInputDeviceId = closure_128_1;
            if (!obj9.supportsFeature(constants.SET_VIDEO_DEVICE_BY_ID)) {
              const voiceEngine = tmp2(2142).getVoiceEngine();
              let num3 = -1;
              if (forEach != closure_128_0) {
                num3 = closure_128_0.index;
              }
              voiceEngine.setVideoInputDevice(num3);
              const connections = closure_129_1.connections;
              forEach = connections.forEach;
              const item = forEach((setVideoBroadcast) =>
                setVideoBroadcast.setVideoBroadcast(closure_1_1.shouldConnectionBroadcastVideo(setVideoBroadcast)),
              );
              const obj = tmp2(2142);
            }
            if (forEach == closure_128_0) {
              closure_128_2 = closure_1_16;
              const voiceEngine1 = tmp2(2142).getVoiceEngine();
              voiceEngine1.setVideoInputDevice(closure_128_2);
              const obj3 = tmp2(2142);
            }
            if (forEach == closure_128_0.originalId) {
              const id2 = closure_128_0.id;
            }
            const originalId = closure_128_0.originalId;
            obj9 = tmp2(2142);
          }
        }
      } catch (tmp42) {
        c3 = tmp;
        throw tmp42;
      }
    }
  })();
};
prototype["getVideoInputDeviceId"] = function getVideoInputDeviceId() {
  return this.videoInputDeviceId;
};
prototype["setAsyncVideoInputDeviceInit"] = function setAsyncVideoInputDeviceInit(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  const setAsyncVideoInputDeviceInitSetting = voiceEngine.setAsyncVideoInputDeviceInitSetting;
  if (setAsyncVideoInputDeviceInitSetting != null) {
    const result = setAsyncVideoInputDeviceInitSetting(arg0);
  }
  const voiceEngine1 = inject.getVoiceEngine();
  const setAsyncVideoInputDeviceInit = voiceEngine1.setAsyncVideoInputDeviceInit;
  if (setAsyncVideoInputDeviceInit != null) {
    const result1 = setAsyncVideoInputDeviceInit(arg0);
  }
  const tmpResult = inject;
};
prototype["getCodecCapabilities"] = function getCodecCapabilities(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  const codecCapabilities = voiceEngine.getCodecCapabilities(arg0);
};
prototype["setGoLiveSource"] = function setGoLiveSource(arg0, arg1) {
  const self = this;
  closure_1 = arg0;
  closure_0 = arg1;
  if (null != arg0) {
    self.eachConnection((streamUserId) => {
      if (!tmp) {
        streamUserId.setGoLiveSource(closure_1);
        streamUserId.setVideoBroadcast(self.shouldConnectionBroadcastVideo(streamUserId));
      }
      tmp = closure_0 === constants4.STREAM && streamUserId.streamUserId !== streamUserId.userId;
    }, arg1);
  } else {
    self.eachConnection((clearDesktopSource) => {
      clearDesktopSource.clearDesktopSource();
      clearDesktopSource.clearGoLiveDevices();
      clearDesktopSource.setSoundshareSource(0, false);
      clearDesktopSource.setVideoBroadcast(self.shouldConnectionBroadcastVideo(clearDesktopSource));
    }, arg1);
  }
};
prototype["setClipsSource"] = function setClipsSource(quality) {
  const voiceEngine = inject.getVoiceEngine();
  if (null != voiceEngine.setClipsSource) {
    if (null != voiceEngine.setOnClipsRecordingEvent) {
      if (null != voiceEngine.applyClipsSettings) {
        if (null != quality) {
          quality = quality.quality;
          const resolution = quality.resolution;
          if (resolution <= 480) {
            let result = (resolution / 3) * 4;
          } else {
            result = (resolution / 9) * 16;
          }
          const self = this;
          const desktopDescription = quality.desktopDescription;
          ({ id, soundshareId } = desktopDescription);
          const obj2 = { id, soundshareId, applicationName: quality.applicationName };
          this.clipsRecordingEventContext = obj2;
          ({
            useLoopback,
            useVideoHook,
            useGraphicsCapture,
            useQuartzCapturer,
            allowScreenCaptureKit,
            hdrCaptureMode,
            videoHookAllowDx12,
            minCaptureWidth,
            minCaptureHeight,
          } = desktopDescription);
          const result1 = this.registerClipsRecordingEventHandler();
          const applyClipsSettings = voiceEngine.applyClipsSettings;
          if (applyClipsSettings != null) {
            const size = {
              useVideoHook,
              useGraphicsCapture,
              useQuartzCapturer,
              allowScreenCaptureKit,
              hdrCaptureMode,
              videoHookAllowDx12,
              soundshareLoopback: useLoopback,
              frameRate: quality.frameRate,
              width: result,
              height: resolution,
              bitrateKbps: null,
              videoEncoderExperiments: null,
              minCaptureWidth: null,
              minCaptureHeight: null,
            };
            const bitratePercent = quality.bitratePercent;
            let rounded;
            if (null != bitratePercent) {
              const _Math = Math;
              const _Math2 = Math;
              const _Math3 = Math;
              rounded = Math.round((6000 * Math.min(100, Math.max(10, bitratePercent))) / 100);
            }
            size.bitrateKbps = rounded;
            size.videoEncoderExperiments = quality.videoEncoderExperiments;
            size.minCaptureWidth = minCaptureWidth;
            size.minCaptureHeight = minCaptureHeight;
            applyClipsSettings(size);
          }
          if (null != id) {
            let parts = id.split(":");
          } else {
            parts = ["", ""];
          }
          const tmp8 = _slicedToArray(parts, 2);
          const first = tmp8[0];
          const obj3 = { id: tmp8[1], soundshareId: null };
          let num10 = 0;
          if (null != soundshareId) {
            num10 = soundshareId;
          }
          obj3.soundshareId = num10;
          voiceEngine.setClipsSource(obj3);
        } else {
          voiceEngine.setClipsSource({ id: "", soundshareId: 0 });
        }
      }
    }
  }
};
prototype["startSnapshotCapture"] = function startSnapshotCapture(width, arg1) {
  closure_0 = arg1;
  let self = this;
  const voiceEngine = inject.getVoiceEngine();
  if (tmp) {
    let num = width.width;
    if (num == null) {
      num = 0;
    }
    let size = { width: num, height: null, intervalMs: null };
    let num2 = width.height;
    if (num2 == null) {
      num2 = 0;
    }
    size.height = num2;
    size.intervalMs = width.intervalMs;
    closure_0 = asyncGeneratorStep(async (arg0, arg1, arg2, arg3, arg4) => {
      closure_0 = arg0;
      let logger = arg1;
      closure_2 = arg2;
      closure_3 = arg3;
      closure_4 = arg4;
      c9 = 0;
      c10 = 0;
      c8 = 0;
      return (async (arg0, value, arg2, arg3, arg4) => {
        if (c10 === 2) {
          c10 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp8 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "Icon", done: null };
          }
        } else {
          try {
            c10 = 2;
            if (0 === c9) {
              if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else if (arg0 === 2) {
                c10 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                closure_6 = tmp4;
                closure_5 = tmp6;
                closure_133_0 = closure_0;
                closure_133_1 = logger;
                closure_133_2 = closure_2;
                closure_133_3 = closure_3;
                closure_133_4 = closure_4;
                c8 = 2;
                c9 = 3;
                c10 = 1;
                const obj4 = { value: Promise.resolve(), done: false };
                return obj4;
              }
            } else if (1 === tmp9) {
              c8 = 0;
              const signalSnapshotProcessed4 = closure_2.signalSnapshotProcessed;
              if (signalSnapshotProcessed4 != null) {
                const result = signalSnapshotProcessed4(closure_133_0);
              }
              throw closure_7;
            } else {
              if (2 === tmp9) {
                c8 = 1;
                closure_133_5 = closure_7;
                logger = logger.logger;
                logger.error("Snapshot consumer failed:", closure_133_5);
              } else if (3 === tmp9) {
                if (arg0 === 1) {
                  c10 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c8 = 0;
                  const signalSnapshotProcessed2 = closure_2.signalSnapshotProcessed;
                  if (signalSnapshotProcessed2 != null) {
                    const result1 = signalSnapshotProcessed2(closure_133_0);
                  }
                  c10 = 3;
                  const obj5 = { value, done: true };
                  return obj5;
                } else {
                  const size = {
                    image: closure_133_1,
                    mimeType: "image/png",
                    width: closure_133_2,
                    height: closure_133_3,
                    encodeMs: closure_133_4,
                  };
                  c9 = 4;
                  c10 = 1;
                  const obj6 = { value: closure_0(size), done: false };
                  return obj6;
                }
              } else if (arg0 === 1) {
                c10 = 3;
                throw value;
              } else if (arg0 === 2) {
                c8 = 0;
                const signalSnapshotProcessed = closure_2.signalSnapshotProcessed;
                if (signalSnapshotProcessed != null) {
                  const result2 = signalSnapshotProcessed(closure_133_0);
                }
                c10 = 3;
                const obj = { value, done: true };
                return obj;
              } else {
                c8 = 1;
              }
              c8 = 0;
              const signalSnapshotProcessed3 = closure_2.signalSnapshotProcessed;
              if (signalSnapshotProcessed3 != null) {
                const result3 = signalSnapshotProcessed3(closure_133_0);
              }
              c10 = 3;
              return { value: "Icon", done: null };
            }
          } catch (tmp51) {
            closure_7 = tmp51;
            if (tmp5 === c8) {
              c10 = tmp3;
              throw tmp51;
            } else if (tmp2 === tmp53) {
              c9 = tmp2;
            } else {
              c9 = tmp;
            }
          }
        }
      })();
    });
    voiceEngine.startSnapshotCapture(size, function () {
      self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    });
  }
  tmp = null != voiceEngine.startSnapshotCapture && null != voiceEngine.signalSnapshotProcessed;
};
prototype["stopSnapshotCapture"] = function stopSnapshotCapture() {
  const voiceEngine = inject.getVoiceEngine();
  const stopSnapshotCapture = voiceEngine.stopSnapshotCapture;
  if (stopSnapshotCapture != null) {
    stopSnapshotCapture();
  }
};
prototype["setSnapshotSource"] = function setSnapshotSource(useGraphicsCapture) {
  const voiceEngine = inject.getVoiceEngine();
  if (null != voiceEngine.setSnapshotSource) {
    if (null != useGraphicsCapture) {
      ({ id, useGraphicsCaptureApiLevel } = useGraphicsCapture);
      const tmp4 = _objectWithoutProperties(useGraphicsCapture, closure_3);
      if (obj3.test(id)) {
        const obj2 = {};
        const merged = Object.assign(tmp4);
        obj2.id = id;
        if (useGraphicsCaptureApiLevel == null) {
          let num = 0;
          if (useGraphicsCapture.useGraphicsCapture) {
            num = 1;
          }
          useGraphicsCaptureApiLevel = num;
        }
        obj2.graphicsCaptureApiLevel = useGraphicsCaptureApiLevel;
        voiceEngine.setSnapshotSource(obj2);
      } else {
        const self = this;
        const logger = this.logger;
        const _HermesInternal = HermesInternal;
        logger.warn("setSnapshotSource: rejected " + id + "; only game windows can be snapshotted");
        voiceEngine.setSnapshotSource({ id: "" });
      }
      obj3 = /^window:\d+$/;
    } else {
      voiceEngine.setSnapshotSource({ id: "" });
    }
  }
};
prototype["getSnapshotStats"] = function getSnapshotStats() {
  const voiceEngine = inject.getVoiceEngine();
  const getSnapshotStats = voiceEngine.getSnapshotStats;
  let snapshotStats;
  if (getSnapshotStats != null) {
    snapshotStats = getSnapshotStats();
  }
  if (snapshotStats == null) {
    snapshotStats = Promise.resolve(null);
  }
  return snapshotStats;
};
prototype["setClipsQualitySettings"] = function setClipsQualitySettings(arg0, arg1, arg2, arg3) {
  const voiceEngine = inject.getVoiceEngine();
  if (null == voiceEngine.applyClipsQualitySettings) {
    return false;
  } else {
    const result = voiceEngine.applyClipsQualitySettings(arg0, arg1, arg2);
    let rounded;
    if (null != arg3) {
      const _Math = Math;
      const _Math2 = Math;
      const _Math3 = Math;
      rounded = Math.round((6000 * Math.min(100, Math.max(10, arg3))) / 100);
    }
    if (tmp3) {
      const obj2 = { bitrateKbps: rounded };
      voiceEngine.applyClipsSettings(obj2);
    }
    return true;
  }
};
prototype["setSoundshareSource"] = function setSoundshareSource(arg0, arg1, arg2) {
  closure_0 = arg0;
  closure_1 = arg1;
  closure_2 = arg2;
  this.eachConnection((streamUserId) => {
    if (!tmp) {
      streamUserId.setSoundshareSource(closure_0, closure_1);
    }
    tmp = closure_2 === constants4.STREAM && streamUserId.streamUserId !== streamUserId.userId;
  }, arg2);
};
prototype["getDesktopSource"] = function getDesktopSource() {
  const error = new Error("NO_STREAM");
  return Promise.reject(error);
};
prototype["getScreenPreviews"] = function getScreenPreviews(arg0, arg1, arg2) {
  _require = arg0;
  closure_1 = arg1;
  let voiceEngine = require("inject").getVoiceEngine();
  if (null != voiceEngine.setPreviewsUseWgc) {
    voiceEngine.setPreviewsUseWgc(arg2);
  }
  let obj = require("inject");
  return new Promise((fn) => {
    closure_0 = fn;
    if (null != obj.getVoiceEngine().getScreenPreviews) {
      const voiceEngine = inject.getVoiceEngine();
      const screenPreviews = voiceEngine.getScreenPreviews(closure_0, closure_1, (arr) => {
        closure_0(
          arr.map((item, index) => {
            const obj = {};
            const merged = Object.assign(item);
            obj.name = `Screen ${index}${1}`;
            return obj;
          }),
        );
      });
      const tmpResult = inject;
    } else {
      fn([]);
    }
    obj = inject;
  });
};
prototype["setClipsModulePath"] = function setClipsModulePath(arg0) {
  const result = this.registerClipsRecordingEventHandler();
  const voiceEngine = inject.getVoiceEngine();
  const setClipsModulePath = voiceEngine.setClipsModulePath;
  if (setClipsModulePath != null) {
    setClipsModulePath(arg0);
  }
};
prototype["setClipsDataPath"] = function setClipsDataPath(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  const setClipsDataPath = voiceEngine.setClipsDataPath;
  if (setClipsDataPath != null) {
    setClipsDataPath(arg0);
  }
};
prototype["setClipsSentryConfig"] = function setClipsSentryConfig(arg0, arg1, arg2) {
  const voiceEngine = inject.getVoiceEngine();
  const setClipsSentryConfig = voiceEngine.setClipsSentryConfig;
  if (setClipsSentryConfig != null) {
    setClipsSentryConfig(arg0, arg1, arg2);
  }
};
prototype["watchDeviceHardwareMutedChange"] = function watchDeviceHardwareMutedChange(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  if (voiceEngine.setDeviceHardwareMutedChangeCallback != null) {
    const self = this;
    const result = setDeviceHardwareMutedChangeCallback(arg0, this.handleDeviceHardwareMutedChange);
  }
};
prototype["hasClipsV3Support"] = function hasClipsV3Support() {
  const voiceEngine = inject.getVoiceEngine();
  return (
    null != voiceEngine.setClipsModulePath &&
    null != voiceEngine.setClipsRecordingEnabled &&
    null != voiceEngine.exportClipToFile
  );
};
prototype["registerClipsRecordingEventHandler"] = function registerClipsRecordingEventHandler() {
  const self = this;
  const voiceEngine = self(2142).getVoiceEngine();
  if (!tmp) {
    self.clipsRecordingEventHandlerRegistered = true;
    const result = voiceEngine.setOnClipsRecordingEvent((arg0, arg1) => {
      const clipsRecordingEventContext = self.clipsRecordingEventContext;
      ({ id, soundshareId } = clipsRecordingEventContext);
      const logger = self.logger;
      logger.info(
        "Clips recording event: " +
          GoLiveEnded[arg0] +
          " received for stream " +
          id +
          " and sound " +
          soundshareId +
          ".",
      );
      if (arg0 === GoLiveEnded.GoLiveEnded) {
        self.emit(MediaEngineEvent.MediaEngineEvent.ClipsRecordingRestartNeeded);
      } else if (arg0 === GoLiveEnded.Error) {
        let str2 = "Failed to set clips source in media engine";
        if (null != arg1) {
          str2 = "Failed to set clips source in media engine";
          if ("" !== arg1) {
            str2 = arg1;
          }
        }
        self.emit(MediaEngineEvent.MediaEngineEvent.ClipsInitFailure, str2, clipsRecordingEventContext.applicationName);
      } else if (arg0 === GoLiveEnded.IdleShutdown) {
        self.emit(MediaEngineEvent.MediaEngineEvent.ClipsBridgeIdleShutdown);
      } else if (arg0 === GoLiveEnded.RecordingHealthy) {
        self.emit(MediaEngineEvent.MediaEngineEvent.ClipsRecordingHealthy);
      } else if (arg0 === GoLiveEnded.RecordingActive) {
        self.emit(MediaEngineEvent.MediaEngineEvent.ClipsRecordingReadyChanged, true);
      } else if (arg0 === GoLiveEnded.RecordingInactive) {
        self.emit(MediaEngineEvent.MediaEngineEvent.ClipsRecordingReadyChanged, false);
      } else {
        if (!tmp3) {
          self.emit(MediaEngineEvent.MediaEngineEvent.ClipsRecordingEnded, id, soundshareId);
        }
        tmp3 = arg0 !== GoLiveEnded.Ended && arg0 !== GoLiveEnded.StoppedByGoLive;
      }
    });
  }
};
prototype["setClipsUIActive"] = function setClipsUIActive(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  const setClipsUIActive = voiceEngine.setClipsUIActive;
  if (setClipsUIActive != null) {
    setClipsUIActive(arg0);
  }
};
prototype["setClipsV3MLEnabled"] = function setClipsV3MLEnabled(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  const setClipsV3MLEnabled = voiceEngine.setClipsV3MLEnabled;
  if (setClipsV3MLEnabled != null) {
    setClipsV3MLEnabled(arg0);
  }
};
prototype["setClipsAudioModelOverride"] = function setClipsAudioModelOverride(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  const setClipsAudioModelOverride = voiceEngine.setClipsAudioModelOverride;
  if (setClipsAudioModelOverride != null) {
    const result = setClipsAudioModelOverride(arg0);
  }
};
prototype["setClipsRecordingEnabled"] = function setClipsRecordingEnabled(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  const setClipsRecordingEnabled = voiceEngine.setClipsRecordingEnabled;
  if (setClipsRecordingEnabled != null) {
    const result = setClipsRecordingEnabled(arg0);
  }
};
prototype["setClipsCaptureOverrides"] = function setClipsCaptureOverrides(captureOverrides) {
  const voiceEngine = inject.getVoiceEngine();
  const applyClipsSettings = voiceEngine.applyClipsSettings;
  if (applyClipsSettings != null) {
    const obj2 = { captureOverrides };
    applyClipsSettings(obj2);
  }
};
prototype["setClipBufferLength"] = function setClipBufferLength(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  const setClipBufferLength = voiceEngine.setClipBufferLength;
  if (setClipBufferLength != null) {
    setClipBufferLength(arg0);
  }
};
prototype["getSystemSteadyClockNowMs"] = function getSystemSteadyClockNowMs() {
  const voiceEngine = inject.getVoiceEngine();
  const getSystemSteadyClockNowMs = voiceEngine.getSystemSteadyClockNowMs;
  let systemSteadyClockNowMs;
  if (getSystemSteadyClockNowMs != null) {
    systemSteadyClockNowMs = getSystemSteadyClockNowMs();
  }
  if (systemSteadyClockNowMs == null) {
    systemSteadyClockNowMs = null;
  }
  return systemSteadyClockNowMs;
};
prototype["saveClipEx"] = function saveClipEx(arg0) {
  _require = arg0;
  let saveClipEx = require("inject").getVoiceEngine();
  let obj = require("inject");
  return new Promise((arg0, fn) => {
    closure_0 = arg0;
    saveClipEx = fn;
    function onSuccess(duration, arg1, thumbnail, metadata) {
      try {
        let str = "{}";
        if ("" !== arg1) {
          str = arg1;
        }
        let parsed = JSON.parse(str);
        const obj = { duration, clipStats: parsed };
        let tmp5 = undefined !== thumbnail;
        if (tmp5) {
          tmp5 = thumbnail.length > 0;
        }
        if (tmp5) {
          obj.thumbnail = thumbnail;
        }
        let tmp7 = undefined !== metadata;
        if (tmp7) {
          tmp7 = metadata.length > 0;
        }
        if (tmp7) {
          obj.metadata = metadata;
        }
        return closure_0(obj);
      } catch (err) {
        parsed = {};
      }
    }
    function onFailure(arg0) {
      try {
        let str = "{}";
        if ("" !== arg0) {
          str = arg0;
        }
        return closure_1(JSON.parse(str));
      } catch (err) {
        return closure_1({ errorMessage: "clip save failed", errorAt: "unknown" });
      }
    }
    if (null == saveClipEx.saveClipEx) {
      ({ filepath, metadata, thumbnailMs, startMs, endMs, trimStartMs, trimEndMs, userId } = closure_0);
      if (null != userId) {
        let tmp5 = null == obj.saveClipForUser && null == obj.saveClipForUserWithTime;
        let tmp7 = null == obj.saveClipForUser && null == obj.saveClipForUserWithTime;
      } else {
        tmp5 = null == obj.setClipBufferLength;
        if (!tmp5) {
          tmp5 = null == obj.saveClip && null == obj.saveClipWithTime;
          const tmp6 = null == obj.saveClip && null == obj.saveClipWithTime;
        }
      }
      if (tmp5) {
        fn("unsupported");
      } else {
        function onLegacySuccess(arg0, arg1, arg2) {
          return onSuccess(arg0, arg2, arg1, undefined);
        }
        function onLegacyTimeSuccess(arg0, arg1, arg2) {
          return onSuccess(arg0, arg1, undefined, arg2);
        }
        if (tmp4) {
          if (null != obj.saveClipForUserWithTime) {
            if (startMs == null) {
              startMs = null;
            }
            if (endMs == null) {
              endMs = null;
            }
            if (trimStartMs == null) {
              trimStartMs = null;
            }
            if (trimEndMs == null) {
              trimEndMs = null;
            }
            const result = obj.saveClipForUserWithTime(
              userId,
              filepath,
              metadata,
              startMs,
              endMs,
              trimStartMs,
              trimEndMs,
              onLegacyTimeSuccess,
              onFailure,
              thumbnailMs,
            );
          } else {
            const saveClipForUser = obj.saveClipForUser;
            if (obj3.supportsFeature(constants5.CLIPS_THUMBNAIL)) {
              if (saveClipForUser != null) {
                saveClipForUser(userId, filepath, metadata, onLegacySuccess, onFailure, thumbnailMs);
              }
            } else if (saveClipForUser != null) {
              saveClipForUser(userId, filepath, metadata, onLegacySuccess, onFailure);
            }
            obj3 = inject;
          }
        } else if (null != obj.saveClipWithTime) {
          let tmp11 = startMs;
          if (startMs == null) {
            tmp11 = null;
          }
          let tmp12 = endMs;
          if (endMs == null) {
            tmp12 = null;
          }
          let tmp13 = trimStartMs;
          if (trimStartMs == null) {
            tmp13 = null;
          }
          let tmp14 = trimEndMs;
          if (trimEndMs == null) {
            tmp14 = null;
          }
          obj.saveClipWithTime(
            filepath,
            metadata,
            tmp11,
            tmp12,
            tmp13,
            tmp14,
            onLegacyTimeSuccess,
            onFailure,
            thumbnailMs,
          );
        } else {
          const saveClip = obj.saveClip;
          if (obj2.supportsFeature(constants5.CLIPS_THUMBNAIL)) {
            if (saveClip != null) {
              saveClip(filepath, metadata, onLegacySuccess, onFailure, thumbnailMs);
            }
          } else if (saveClip != null) {
            saveClip(filepath, metadata, onLegacySuccess, onFailure);
          }
          obj2 = inject;
        }
      }
    } else {
      obj.saveClipEx(closure_0, onSuccess, onFailure);
    }
  });
};
prototype["updateClipMetadata"] = function updateClipMetadata(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  const voiceEngine = inject.getVoiceEngine();
  if (null == voiceEngine.updateClipMetadata) {
    let rejectResult = Promise.reject("unsupported");
  } else {
    rejectResult = new Promise((arg0, arg1) => {
      voiceEngine.updateClipMetadata(closure_0, closure_1, arg0, arg1);
    });
  }
  return rejectResult;
};
prototype["saveScreenshot"] = function saveScreenshot(arg0, arg1, arg2, arg3, arg4) {
  closure_0 = arg0;
  closure_1 = arg1;
  closure_2 = arg2;
  closure_3 = arg3;
  closure_4 = arg4;
  const voiceEngine = inject.getVoiceEngine();
  if (null == voiceEngine.saveScreenshot) {
    let rejectResult = Promise.reject("unsupported");
  } else {
    rejectResult = new Promise((arg0, arg1) => {
      closure_0 = arg0;
      let str = closure_3;
      if (closure_3 == null) {
        str = "";
      }
      let num = closure_4;
      if (closure_4 == null) {
        num = 0;
      }
      voiceEngine.saveScreenshot(
        closure_0,
        closure_1,
        str,
        closure_2,
        num,
        (arg0) => {
          closure_0(Buffer.from(arg0));
        },
        arg1,
      );
    });
  }
  return rejectResult;
};
prototype["setClipsPerfMonitoring"] = function setClipsPerfMonitoring(arg0, arg1, arg2) {
  const setClipsPerfMonitoring = inject.getVoiceEngine().setClipsPerfMonitoring;
  if (null == setClipsPerfMonitoring) {
    let rejectResult = Promise.reject("unsupported");
  } else {
    rejectResult = setClipsPerfMonitoring(arg0, arg1, arg2);
  }
  return rejectResult;
};
prototype["exportClipToFile"] = function exportClipToFile(arg0, arg1, arg2) {
  closure_0 = arg0;
  closure_1 = arg1;
  closure_2 = arg2;
  const exportClipToFile = inject.getVoiceEngine().exportClipToFile;
  if (null == exportClipToFile) {
    let rejectResult = Promise.reject("unsupported");
  } else {
    rejectResult = new Promise((arg0, arg1) => {
      closure_0 = arg0;
      closure_1 = arg1;
      exportClipToFile(
        closure_0,
        closure_1,
        closure_2,
        (filepath, arg1) => {
          if (typeof filepath === "string") {
            const obj = { filepath, formattedForUpload: true === arg1 };
            closure_0(obj);
          } else {
            closure_1("unsupported: native exportClipToFile returned non-string");
          }
        },
        arg1,
      );
    });
  }
  return rejectResult;
};
prototype["getWindowPreviews"] = function getWindowPreviews(arg0, arg1, arg2) {
  _require = arg0;
  closure_1 = arg1;
  let voiceEngine = require("inject").getVoiceEngine();
  if (null != voiceEngine.setPreviewsUseWgc) {
    voiceEngine.setPreviewsUseWgc(arg2);
  }
  let obj = require("inject");
  return new Promise((fn) => {
    closure_0 = fn;
    if (null != obj.getVoiceEngine().getWindowPreviews) {
      const voiceEngine = inject.getVoiceEngine();
      const windowPreviews = voiceEngine.getWindowPreviews(closure_0, closure_1, (arg0) => {
        closure_0(arg0);
      });
      const tmpResult = inject;
    } else {
      fn([]);
    }
    obj = inject;
  });
};
prototype["getSingleWindowPreview"] = function getSingleWindowPreview(arg0, arg1, arg2, arg3) {
  closure_0 = arg0;
  closure_1 = arg1;
  dependencyMap = arg2;
  closure_3 = arg3;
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
        return { value: "Icon", done: null };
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
            closure_128_0 = undefined;
            const voiceEngine = tmp2(dependencyMap[9]).getVoiceEngine();
            if (null != voiceEngine.setPreviewsUseWgc) {
              voiceEngine.setPreviewsUseWgc(closure_3);
            }
            const obj9 = tmp2(dependencyMap[9]);
            if (null != tmp21Result.getVoiceEngine().getSingleWindowPreview) {
              const voiceEngine1 = tmp2(tmp22[9]).getVoiceEngine();
              c1 = 1;
              dependencyMap = 1;
              const obj4 = { value: voiceEngine1.getSingleWindowPreview(tmp2, closure_1, closure_2), done: false };
              return obj4;
            } else {
              dependencyMap = 3;
              return { value: null, done: true };
            }
            tmp21Result = tmp2(dependencyMap[9]);
          }
        } else if (arg0 === 1) {
          dependencyMap = 3;
          throw value;
        } else if (arg0 === 2) {
          dependencyMap = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          closure_128_0 = value;
          let first = null;
          if (closure_128_0.length > 0) {
            first = closure_128_0[0];
          }
          dependencyMap = 3;
          const obj = { value: first, done: true };
          return obj;
        }
      } catch (tmp16) {
        dependencyMap = tmp;
        throw tmp16;
      }
    }
  })();
};
prototype["setAudioSubsystem"] = function setAudioSubsystem(arg0) {
  if (null != obj.getVoiceEngine().setAudioSubsystem) {
    const voiceEngine = inject.getVoiceEngine();
    voiceEngine.setAudioSubsystem(arg0);
    const tmpResult = inject;
  }
  obj = inject;
};
prototype["setOffloadAdmControls"] = function setOffloadAdmControls(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  if (null != voiceEngine.setOffloadAdmControls) {
    const result = voiceEngine.setOffloadAdmControls(arg0);
  }
};
prototype["updateFieldTrial"] = function updateFieldTrial(arg0, arg1) {
  const voiceEngine = inject.getVoiceEngine();
  const updateFieldTrial = voiceEngine.updateFieldTrial;
  if (updateFieldTrial != null) {
    updateFieldTrial(arg0, arg1);
  }
};
prototype["queueAudioSubsystem"] = function queueAudioSubsystem(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  if (null != voiceEngine.queueAudioSubsystem) {
    voiceEngine.queueAudioSubsystem(arg0);
  } else {
    const self = this;
    this.setAudioSubsystem(arg0);
  }
};
prototype["getAudioSubsystem"] = function getAudioSubsystem() {
  return this.audioSubsystem;
};
prototype["getAudioLayer"] = function getAudioLayer() {
  return this.audioLayer;
};
prototype["getDebugLogging"] = function getDebugLogging() {
  let debugLogging = this.supports(constants3.DEBUG_LOGGING);
  if (debugLogging) {
    const voiceEngine = inject.getVoiceEngine();
    debugLogging = voiceEngine.getDebugLogging();
  }
  return debugLogging;
};
prototype["setDebugLogging"] = function setDebugLogging(arg0) {
  if (this.supports(constants3.DEBUG_LOGGING)) {
    const voiceEngine = inject.getVoiceEngine();
    voiceEngine.setDebugLogging(arg0);
  }
};
prototype["setLoopback"] = function setLoopback(arg0, arg1) {
  let tmp = arg0;
  if (null != obj.getVoiceEngine().setLoopback) {
    const voiceEngine = inject.getVoiceEngine();
    const obj2 = {
      echoCancellation: null,
      noiseSuppression: null,
      automaticGainControl: null,
      automaticGainControlConfig: null,
      noiseCancellation: null,
      noiseCancellationDuringProcessing: null,
    };
    ({
      echoCancellation: obj4.echoCancellation,
      noiseSuppression: obj4.noiseSuppression,
      automaticGainControlConfig,
    } = arg1);
    let enabled;
    if (automaticGainControlConfig != null) {
      enabled = automaticGainControlConfig.enabled;
    }
    obj2.automaticGainControl = enabled;
    ({
      automaticGainControlConfig: obj4.automaticGainControlConfig,
      noiseCancellation: obj4.noiseCancellation,
      noiseCancellationDuringProcessing: obj4.noiseCancellationDuringProcessing,
    } = arg1);
    voiceEngine.setLoopback(tmp, obj2);
    const tmp2Result = inject;
  }
  const self = this;
  obj = inject;
  if (null != tmp2Result4.getVoiceEngine().setEmitVADLevel2) {
    const voiceEngine1 = inject.getVoiceEngine();
    if (!tmp) {
      tmp = self.listenerCount(MediaEngineEvent.MediaEngineEvent.VoiceActivity) > 0;
    }
    voiceEngine1.setEmitVADLevel2(tmp);
    const tmp2Result5 = inject;
  } else {
    const voiceEngine2 = inject.getVoiceEngine();
    let tmp6 = tmp;
    if (!tmp) {
      tmp6 = self.listenerCount(MediaEngineEvent.MediaEngineEvent.VoiceActivity) > 0;
    }
    const obj3 = {
      echoCancellation: null,
      noiseSuppression: null,
      automaticGainControl: null,
      noiseCancellation: null,
      noiseCancellationDuringProcessing: null,
    };
    ({
      echoCancellation: obj6.echoCancellation,
      noiseSuppression: obj6.noiseSuppression,
      automaticGainControlConfig: automaticGainControlConfig2,
    } = arg1);
    let enabled1;
    if (automaticGainControlConfig2 != null) {
      enabled1 = automaticGainControlConfig2.enabled;
    }
    obj3.automaticGainControl = enabled1;
    ({
      noiseCancellation: obj6.noiseCancellation,
      noiseCancellationDuringProcessing: obj6.noiseCancellationDuringProcessing,
    } = arg1);
    voiceEngine2.setEmitVADLevel(tmp6, tmp, obj3);
    const tmp2Result6 = inject;
  }
  tmp2Result4 = inject;
};
prototype["getLoopback"] = function getLoopback() {
  return false;
};
prototype["getCodecSurvey"] = function getCodecSurvey() {
  const self = this;
  if (null != this.codecSurvey) {
    let resolved = Promise.resolve(tmp.codecSurvey);
  } else {
    resolved = new Promise((arg0, fn) => {
      closure_0 = arg0;
      const voiceEngine = self(dependencyMap[9]).getVoiceEngine();
      if (null != voiceEngine.getCodecSurvey) {
        const codecSurvey = voiceEngine.getCodecSurvey((codecSurvey) => {
          self.codecSurvey = codecSurvey;
          closure_0(codecSurvey);
        });
      } else {
        const _Error = Error;
        const error = new Error("getCodecSurvey is not implemented.");
        fn(error);
      }
    });
  }
  return resolved;
};
prototype["writeAudioDebugState"] = function writeAudioDebugState() {
  return new Promise((fn, fn2) => {
    const writeAudioDebugState = require("inject").getVoiceEngine().writeAudioDebugState;
    if (null != writeAudioDebugState) {
      writeAudioDebugState();
      fn();
    } else {
      const _Error = Error;
      const error = new Error("Audio debug state is not supported.");
      fn2(error);
    }
  });
};
prototype["startAecDump"] = function startAecDump() {};
prototype["stopAecDump"] = function stopAecDump() {};
prototype["setAecDump"] = function setAecDump(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  const setAecDump = voiceEngine.setAecDump;
  if (setAecDump != null) {
    setAecDump(arg0);
  }
};
prototype["startRecordingRawSamples"] = function startRecordingRawSamples(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  const startRecordingRawSamples = voiceEngine.startRecordingRawSamples;
  if (startRecordingRawSamples != null) {
    const result = startRecordingRawSamples(arg0);
  }
};
prototype["stopRecordingRawSamples"] = function stopRecordingRawSamples() {
  const voiceEngine = inject.getVoiceEngine();
  const stopRecordingRawSamples = voiceEngine.stopRecordingRawSamples;
  if (stopRecordingRawSamples != null) {
    const result = stopRecordingRawSamples();
  }
};
prototype["processBatchAudioFiles"] = function processBatchAudioFiles(arg0, arg1, arg2, arg3) {
  const voiceEngine = inject.getVoiceEngine();
  const processBatchAudioFiles = voiceEngine.processBatchAudioFiles;
  if (processBatchAudioFiles != null) {
    const result = processBatchAudioFiles(arg0, arg1, arg2, arg3);
  }
};
prototype["cancelBatchAudioProcessing"] = function cancelBatchAudioProcessing() {
  const voiceEngine = inject.getVoiceEngine();
  const cancelBatchAudioProcessing = voiceEngine.cancelBatchAudioProcessing;
  if (cancelBatchAudioProcessing != null) {
    const result = cancelBatchAudioProcessing();
  }
};
prototype["rankRtcRegions"] = function rankRtcRegions(arg0) {
  closure_0 = arg0;
  return new Promise((arg0, fn) => {
    closure_0 = arg0;
    const rankRtcRegions = inject.getVoiceEngine().rankRtcRegions;
    if (null != rankRtcRegions) {
      rankRtcRegions(closure_0, (arg0) => closure_0(arg0));
    } else {
      const _Error = Error;
      const error = new Error("RTC region latency test is not supported.");
      fn(error);
    }
  });
};
prototype["createReplayConnection"] = function createReplayConnection(arg0, arg1) {
  const self = this;
  const replay = ConnectionDefault.createReplay(arg0, arg1);
  let tmp2 = null;
  if (null != replay) {
    replay.on(self(5641).BaseConnectionEvent.Destroy, (arg0) => {
      const connections = self.connections;
      connections.delete(arg0);
      if (self.connectionsEmpty()) {
        inject.setProcessPriority(constants.NORMAL);
      }
    });
    let connections = self.connections;
    connections.add(replay);
    self(2142).setProcessPriority(constants.HIGH);
    self.emit(self(5633).MediaEngineEvent.Connection, replay);
    tmp2 = replay;
    const obj3 = self(2142);
  }
  return tmp2;
};
prototype["setOnVideoContainerResized"] = function setOnVideoContainerResized(onContainerResized) {
  VideoDefault.onContainerResized = onContainerResized;
};
prototype["setMaxSyncDelayOverride"] = function setMaxSyncDelayOverride(arg0) {
  const setMaxSyncDelayOverride = inject.getVoiceEngine().setMaxSyncDelayOverride;
  if (null != setMaxSyncDelayOverride) {
    const result = setMaxSyncDelayOverride(arg0);
  }
};
prototype["applyMediaFilterSettings"] = function applyMediaFilterSettings(arg0) {
  closure_0 = arg0;
  const voiceEngine = inject.getVoiceEngine();
  ({ applyMediaFilterSettings, applyMediaFilterSettingsWithCallback } = voiceEngine);
  if (null != applyMediaFilterSettingsWithCallback) {
    let resolved = new Promise((arg0) => {
      applyMediaFilterSettingsWithCallback(closure_0, arg0);
    });
  } else {
    if (null != applyMediaFilterSettings) {
      const result = applyMediaFilterSettings(arg0);
    }
    resolved = Promise.resolve();
  }
  return resolved;
};
prototype["startLocalAudioRecording"] = function startLocalAudioRecording(arg0) {
  closure_0 = arg0;
  return new Promise((arg0, fn) => {
    closure_0 = arg0;
    closure_1 = fn;
    const startLocalAudioRecording = inject.getVoiceEngine().startLocalAudioRecording;
    if (null != startLocalAudioRecording) {
      const result = startLocalAudioRecording(closure_0, (arg0) => {
        if (arg0) {
          closure_0();
        } else {
          const _Error = Error;
          const error = new Error("Failed to start local audio recording.");
          closure_1(error);
        }
      });
    } else {
      let _Error = Error;
      let error = new Error("startLocalAudioRecording is not supported.");
      fn(error);
    }
  });
};
prototype["stopLocalAudioRecording"] = function stopLocalAudioRecording(arg0) {
  closure_0 = arg0;
  const voiceEngine = inject.getVoiceEngine();
  const stopLocalAudioRecording = voiceEngine.stopLocalAudioRecording;
  if (stopLocalAudioRecording != null) {
    const result = stopLocalAudioRecording((arg0, arg1) => {
      closure_0(arg0, arg1);
    });
  }
  let tmp5 = this.listenerCount(MediaEngineEvent.MediaEngineEvent.VoiceActivity) > 0;
  if (tmp5) {
    tmp5 = null != inject.getVoiceEngine().setEmitVADLevel2;
    const tmpResult = inject;
  }
  if (tmp5) {
    const voiceEngine1 = inject.getVoiceEngine();
    voiceEngine1.setEmitVADLevel2(true);
    const tmpResult2 = inject;
  }
};
prototype["startMicrophoneStream"] = function startMicrophoneStream(arg0, arg1) {
  if (null != arg1) {
    const voiceEngine = inject.getVoiceEngine();
    const obj2 = {};
    const merged = Object.assign(arg1);
    voiceEngine.setTransportOptions(obj2);
  }
  const voiceEngine1 = inject.getVoiceEngine();
  if (voiceEngine1.setMicrophoneStreamCallback != null) {
    const result = setMicrophoneStreamCallback(arg0);
  }
  const voiceEngine2 = inject.getVoiceEngine();
  const startMicrophoneStream = voiceEngine2.startMicrophoneStream;
  if (startMicrophoneStream != null) {
    const result1 = startMicrophoneStream();
  }
  const tmp7Result = inject;
};
prototype["stopMicrophoneStream"] = function stopMicrophoneStream() {
  return new Promise((fn) => {
    const stopMicrophoneStream = require("inject").getVoiceEngine().stopMicrophoneStream;
    if (null != stopMicrophoneStream) {
      stopMicrophoneStream(fn);
    } else {
      fn();
    }
  });
};
prototype["setHasFullbandPerformance"] = function setHasFullbandPerformance(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  const setHasFullbandPerformance = voiceEngine.setHasFullbandPerformance;
  if (setHasFullbandPerformance != null) {
    const result = setHasFullbandPerformance(arg0);
  }
};
prototype["setNcModels"] = function setNcModels(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  const setNcModels = voiceEngine.setNcModels;
  if (setNcModels != null) {
    setNcModels(arg0);
  }
};
prototype["getSupportedSecureFramesProtocolVersion"] = function getSupportedSecureFramesProtocolVersion() {
  let num = inject.getVoiceEngine().SupportedSecureFramesProtocolVersion;
  if (num == null) {
    num = 0;
  }
  return num;
};
prototype["getSupportedBandwidthEstimationExperiments"] = function getSupportedBandwidthEstimationExperiments(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  const getSupportedBandwidthEstimationExperiments = voiceEngine.getSupportedBandwidthEstimationExperiments;
  if (getSupportedBandwidthEstimationExperiments != null) {
    const supportedBandwidthEstimationExperiments = getSupportedBandwidthEstimationExperiments(arg0);
  }
};
prototype["getMLSSigningKey"] = function getMLSSigningKey(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  return new Promise((arg0, fn) => {
    closure_0 = arg0;
    const voiceEngine = inject.getVoiceEngine();
    if (null != voiceEngine.getMLSSigningKey) {
      const mLSSigningKey = voiceEngine.getMLSSigningKey(closure_0, closure_1, (key, signature) =>
        closure_0({ key, signature }),
      );
    } else {
      const _Error = Error;
      const error = new Error("NOT_IMPLEMENTED");
      fn(error);
    }
  });
};
prototype["generateDavePairwiseFingerprint"] = function generateDavePairwiseFingerprint(arg0, arg1, arg2, arg3, arg4) {
  closure_0 = arg0;
  closure_1 = arg1;
  closure_2 = arg2;
  closure_3 = arg3;
  closure_4 = arg4;
  return new Promise((arg0, fn) => {
    closure_0 = arg0;
    closure_1 = fn;
    const voiceEngine = inject.getVoiceEngine();
    if (null != voiceEngine.generateDavePairwiseFingerprint) {
      const _Uint8Array = Uint8Array;
      const uint8Array = new Uint8Array(closure_1);
      const _Uint8Array2 = Uint8Array;
      const uint8Array1 = new Uint8Array(closure_3);
      const davePairwiseFingerprint = voiceEngine.generateDavePairwiseFingerprint(
        closure_0,
        uint8Array,
        closure_2,
        uint8Array1,
        closure_4,
        (byteLength) => {
          if (0 === byteLength.byteLength) {
            const _Error = Error;
            const error = new Error("Native pairwise fingerprint generation failed");
            closure_1(error);
          } else {
            closure_0(byteLength);
          }
        },
      );
    } else {
      let _Error = Error;
      let error = new Error("NOT_IMPLEMENTED");
      fn(error);
    }
  });
};
prototype["setSidechainCompression"] = function setSidechainCompression(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  const setSidechainCompression = voiceEngine.setSidechainCompression;
  if (setSidechainCompression != null) {
    const result = setSidechainCompression(arg0);
  }
};
prototype["setSidechainCompressionStrength"] = function setSidechainCompressionStrength(arg0) {
  const diff = 100 - arg0;
  const sum = closure_1_11 + ((React6 - closure_1_11) * diff) / 100;
  const sum1 = refs + ((React5 - refs) * diff) / 100;
  const voiceEngine = inject.getVoiceEngine();
  const applySidechainCompressionSettings = voiceEngine.applySidechainCompressionSettings;
  if (applySidechainCompressionSettings != null) {
    const obj2 = { threshold: sum, ratio: sum1 };
    const result = applySidechainCompressionSettings(obj2);
  }
};
prototype["setVoiceSampleRateCap"] = function setVoiceSampleRateCap(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  const setVoiceSampleRateCap = voiceEngine.setVoiceSampleRateCap;
  if (setVoiceSampleRateCap != null) {
    const result = setVoiceSampleRateCap(arg0);
  }
};
prototype["setVoiceChannelCountCap"] = function setVoiceChannelCountCap(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  const setVoiceChannelCountCap = voiceEngine.setVoiceChannelCountCap;
  if (setVoiceChannelCountCap != null) {
    const result = setVoiceChannelCountCap(arg0);
  }
};
prototype["setNativeDesktopVideoSourcePickerActive"] = function setNativeDesktopVideoSourcePickerActive(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  const setNativeDesktopVideoSourcePickerActive = voiceEngine.setNativeDesktopVideoSourcePickerActive;
  if (setNativeDesktopVideoSourcePickerActive != null) {
    const result = setNativeDesktopVideoSourcePickerActive(arg0);
  }
};
prototype["presentNativeScreenSharePicker"] = function presentNativeScreenSharePicker(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  const presentNativeScreenSharePicker = voiceEngine.presentNativeScreenSharePicker;
  if (presentNativeScreenSharePicker != null) {
    let str = arg0;
    if (arg0 == null) {
      str = "";
    }
    const result = presentNativeScreenSharePicker(str);
  }
};
prototype["releaseNativeDesktopVideoSourcePickerStream"] = function releaseNativeDesktopVideoSourcePickerStream() {
  const voiceEngine = inject.getVoiceEngine();
  const releaseNativeDesktopVideoSourcePickerStream = voiceEngine.releaseNativeDesktopVideoSourcePickerStream;
  if (releaseNativeDesktopVideoSourcePickerStream != null) {
    const result = releaseNativeDesktopVideoSourcePickerStream();
  }
};
prototype["getSystemMicrophoneMode"] = function getSystemMicrophoneMode() {
  return (async () => {
    const voiceEngine = require("inject").getVoiceEngine();
    const getSystemMicrophoneMode = voiceEngine.getSystemMicrophoneMode;
    if (getSystemMicrophoneMode != null) {
      const systemMicrophoneMode = getSystemMicrophoneMode();
    }
    await systemMicrophoneMode;
    if (value == null) {
      value = "";
    }
    return value;
  })();
};
prototype["showSystemCaptureConfigurationUI"] = function showSystemCaptureConfigurationUI(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  const showSystemCaptureConfigurationUI = voiceEngine.showSystemCaptureConfigurationUI;
  if (showSystemCaptureConfigurationUI != null) {
    const result = showSystemCaptureConfigurationUI(arg0);
  }
};
prototype["fetchAsyncResources"] = function fetchAsyncResources() {
  return Promise.resolve();
};
prototype["getDeviceOSVolume"] = function getDeviceOSVolume(arg0) {
  closure_0 = arg0;
  return (async () => {
    const voiceEngine = v3(dependencyMap[9]).getVoiceEngine();
    const getDeviceOSVolume = voiceEngine.getDeviceOSVolume;
    if (getDeviceOSVolume != null) {
      const deviceOSVolume = getDeviceOSVolume(closure_0);
    }
    await deviceOSVolume;
    return value;
  })();
};
prototype["getDeviceOSMuted"] = function getDeviceOSMuted(arg0) {
  closure_0 = arg0;
  return (async () => {
    const voiceEngine = v3(dependencyMap[9]).getVoiceEngine();
    const getDeviceOSMuted = voiceEngine.getDeviceOSMuted;
    if (getDeviceOSMuted != null) {
      const deviceOSMuted = getDeviceOSMuted(closure_0);
    }
    await deviceOSMuted;
    return value;
  })();
};
prototype["getDeviceAudioEffects"] = function getDeviceAudioEffects(arg0) {
  const voiceEngine = inject.getVoiceEngine();
  if (null != voiceEngine.getDeviceAudioEffects) {
    let deviceAudioEffects = voiceEngine.getDeviceAudioEffects(arg0);
  } else {
    const _Error = Error;
    const error = new Error("Device audio effect querying not supported");
    deviceAudioEffects = Promise.reject(error);
  }
  return deviceAudioEffects;
};
prototype["emitCurrentDevices"] = function emitCurrentDevices(deviceChangeGeneration) {
  closure_0 = deviceChangeGeneration;
  const self = this;
  return (async () => {
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp5 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "Icon", done: null };
      }
    } else {
      try {
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_1 = tmp3;
            closure_128_0 = undefined;
            closure_128_1 = undefined;
            closure_128_2 = undefined;
            closure_128_3 = undefined;
            closure_128_4 = undefined;
            items = [self.getAudioInputDevices(), self.getAudioOutputDevices(), self.getVideoInputDevices()];
            c2 = 1;
            c3 = 1;
            const obj4 = { value: Promise.all(items), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          closure_128_0 = value;
          closure_128_1 = _slicedToArray(closure_128_0, 3);
          closure_128_2 = closure_128_1[0];
          closure_128_3 = closure_128_1[1];
          closure_128_4 = closure_128_1[2];
          if (closure_129_0 === closure_129_1.deviceChangeGeneration) {
            closure_129_1.emit(tmp2(c2[10]).MediaEngineEvent.DeviceChange, closure_128_2, closure_128_3, closure_128_4);
          }
          c3 = 3;
          return { value: "Icon", done: null };
        }
      } catch (tmp17) {
        c3 = tmp;
        throw tmp17;
      }
    }
  })();
};
prototype["watchdogTick"] = function watchdogTick() {
  const self = this;
  _require = false;
  const voiceEngine = require("inject").getVoiceEngine();
  voiceEngine.pingVoiceThread(() => {
    c0 = true;
    self.consecutiveWatchdogFailures = 0;
  });
  const timerId = setTimeout(() => {
    if (!c0) {
      const sum = self.consecutiveWatchdogFailures + 1;
      self.consecutiveWatchdogFailures = sum;
      if (sum > 1) {
        self.emit(MediaEngineEvent.MediaEngineEvent.WatchdogTimeout);
      }
    }
    self.watchdogTick();
  }, closure_20);
};
prototype["connectionsEmpty"] = function connectionsEmpty() {
  return 0 === this.connections.size;
};
let size = fn(2);
let result = size.fileFinishedImporting("../discord_common/js/packages/media-engine/native/index.tsx");

export default MediaEngineNative;
