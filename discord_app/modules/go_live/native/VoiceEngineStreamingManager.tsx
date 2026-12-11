// discord_app/modules/go_live/native/VoiceEngineStreamingManager.tsx
import LoggerDefault from "../../debug/Logger.tsx";
import _modDef38 from "../../../../_runtime/metro/00038__.js";
import DispatcherDefault from "../../../Dispatcher.tsx";
import util from "../../../intl/index.native.tsx";
import HTTPUtils from "../../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import PlatformUtils from "../../../utils/PlatformUtils.tsx";
import useWindowDimensions from "../../screen/useWindowDimensions.native.tsx";
import inject from "../../../../discord_common/js/packages/media-engine/native/inject.tsx";
import UserSettings from "../../user_settings/UserSettings.tsx";
import StreamKeyUtils from "../utils/StreamKeyUtils.tsx";
import StreamActionCreators from "../../../actions/StreamActionCreators.tsx";
import useScreenshareUtils from "../../video_calls/native/useScreenshareUtils.tsx";
import PushNotificationDefault from "../../../lib/pushnotification/PushNotification.tsx";
import AndroidStopAndPauseVideoExperimentDefault from "AndroidStopAndPauseVideoExperiment.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import ApplicationStreamingStore from "../../../stores/ApplicationStreamingStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import SelectedChannelStore from "../../../stores/SelectedChannelStore.tsx";
import LifecycleManager from "../../../lib/LifecycleManager.tsx";

require = fn;
function handleThumbnailUpload() {
  const self = this;
  const apply = closure_16.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_16 = async function _handleThumbnailUpload() {
  closure_1 = arg1;
  c6 = 0;
  c7 = 0;
  c5 = 0;
  return (async (arg0, value) => {
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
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
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_3 = tmp3;
            closure_2 = tmp7;
            closure_130_0 = streamKey;
            closure_130_1 = closure_1;
            const DisableStreamPreviews = UserSettings.DisableStreamPreviews;
            if (!DisableStreamPreviews.getSetting()) {
              timeout.stop();
              const _HermesInternal = HermesInternal;
              const combined = "" + closure_2_7 + closure_1;
              const obj5 = { type: "STREAM_PREVIEW_FETCH_SUCCESS", streamKey, previewURL: combined };
              DispatcherDefault.dispatch(obj5);
              c5 = 1;
              const HTTP = HTTPUtils.HTTP;
              const request = {
                url: closure_2_8.STREAM_PREVIEW(streamKey),
                body: null,
                oldFormErrors: true,
                rejectWithError: false,
              };
              const obj6 = { thumbnail: combined };
              request.body = obj6;
              c6 = 2;
              c7 = 1;
              const obj7 = { value: HTTP.post(request), done: false };
              return obj7;
            }
          }
        } else {
          if (1 === tmp7) {
            c5 = 0;
            closure_130_2 = closure_4;
            closure_131_11.error("Failed to post stream preview", closure_130_2);
            closure_131_12.start(60000, () => closure_2_15(streamKey, closure_1_1));
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 !== 2) {
            c5 = 0;
          }
          c5 = 0;
          c7 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c7 = 3;
      } catch (tmp24) {
        closure_4 = tmp24;
        if (tmp4 === c5) {
          c7 = tmp2;
          throw tmp24;
        } else {
          c6 = tmp;
        }
      }
    }
  })();
};
const Constants = fn(1071);
({
  Base64JPEGPrefix: metroImportDefault,
  Endpoints: closure_8,
  NOOP_NULL: closure_9,
  IOS_BUNDLE_ID: closure_10,
} = Constants);
let obj2 = new LoggerDefault("VoiceEngineStreamingManager");
obj2.enableNativeLogger(true);
const timeout = new fn(5085).Timeout();
const timeout1 = new fn(5085).Timeout();
let closure_14 = [];
const voiceChannelId = SelectedChannelStore.getVoiceChannelId();
class VoiceEngineStreamingManager extends tmp6 {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    if (_e in applyArgumentsResult) {
      str = "Cannot initialize private field twice.";
      throw new TypeError("Cannot initialize private field twice.");
    } else {
      applyArgumentsResult[
        (channelId) => {
          channelId = channelId.channelId;
          if (channelId !== channelId) {
            if (closure_17 != null) {
              closure_17.stopBroadcast();
            }
            allActiveStreams = allActiveStreams.getAllActiveStreams();
            const item = allActiveStreams.forEach((channelId) => {
              if (channelId.channelId !== channelId) {
                const encodeStreamKeyResult = StreamKeyUtils.encodeStreamKey(channelId);
                StreamActionCreators.stopStream(encodeStreamKeyResult, false);
              }
            });
          }
        }
      ] = tmp3;
      return applyArgumentsResult;
    }
  }
}
const prototype = VoiceEngineStreamingManager.prototype;
prototype["_initialize"] = function _initialize() {
  voiceEngine = inject.getVoiceEngine();
  let result = voiceEngine.setBroadcastRequestCallback(() => {
    logger.log("Broadcast Requested");
    closure_1(38)(null != closure_17, "Voice Engine should be initialized in callback");
    closure_14 = [];
    channel = channel.getChannel(voiceChannelId.getVoiceChannelId());
    if (null != channel) {
      const guildId = channel.getGuildId();
      currentUserActiveStream(12007).startStream(guildId, channel.id, { sourceId: "screen:0" });
      currentUserActiveStream = authStore.getCurrentUserActiveStream();
      if (null != currentUserActiveStream) {
        const tmp2Result = closure_1(5805);
        const participant = tmp2Result.selectParticipant(
          channel.id,
          tmp9(5823).encodeStreamKey(currentUserActiveStream),
        );
        if ("android" === closure_17.platform) {
          closure_13.start(15000, () => {
            _modDef38(null != voiceEngine, "Voice Engine should be initialized in callback");
            const size = useWindowDimensions.getWindowDimensions();
            const bound = Math.min(512 / size.width, 288 / size.height);
            const result = voiceEngine.setBroadcastThumbnailCallback(
              size.width * bound,
              size.height * bound,
              300,
              (arg0) => {
                logger.log("Broadcast thumbnail of size:", arg0.length);
                closure_2_15(currentUserActiveStream(dependencyMap[17]).encodeStreamKey(closure_1_0), arg0);
              },
            );
          });
        }
        const tmp9Result = tmp9(5823);
      }
      obj2 = currentUserActiveStream(12007);
      tmp9 = currentUserActiveStream;
    } else {
      const intl = currentUserActiveStream(1113).intl;
      let result = closure_17.stopBroadcastWithError(-1, intl.string(currentUserActiveStream(1113).t["6eKUyf"]));
    }
  });
  const result1 = voiceEngine.setBroadcastFinishedCallback(() => {
    logger.log("Broadcast Finished");
    if (obj.isAndroid()) {
      if (obj2.getConfig({ location: "VoiceEngineStreamingManager" }).enabled) {
        _modDef38(null != voiceEngine, "Voice Engine should be initialized in callback");
        voiceEngine.stopBroadcast();
      }
      obj2 = AndroidStopAndPauseVideoExperimentDefault;
    }
    timeout.stop();
    timeout1.stop();
    obj = PlatformUtils;
    const result = useScreenshareUtils.handleCloseScreenshare();
    const tmp2Result = useScreenshareUtils;
  });
  const result2 = voiceEngine.setBroadcastAnnotatedCallback((arg0) => {
    logger.log("Broadcast Annotated:", arg0);
    if (arg0 !== closure_1_10) {
      const index = closure_1_14.indexOf(arg0, 0);
      if (index > -1) {
        closure_1_14.splice(index, 1);
      }
      closure_1_14.push(arg0);
    }
  });
  const result3 = voiceEngine.setBroadcastVisibilityChangedCallback((arg0) => {
    logger.log("Broadcast Visibility Changed:", arg0);
    if (obj.getConfig({ location: "VoiceEngineStreamingManager" }).enabled) {
      const currentUserActiveStream = authStore.getCurrentUserActiveStream();
      if (null != currentUserActiveStream) {
        StreamActionCreators.setStreamPaused(currentUserActiveStream, !arg0);
      }
    }
    obj = AndroidStopAndPauseVideoExperimentDefault;
  });
  const result4 = voiceEngine.setBroadcastBlockedCallback(() => {
    logger.log("Broadcast Blocked");
    obj2 = { alertBody: null };
    const intl = util.intl;
    obj2.alertBody = intl.string(util.t.iYQlwv);
    const result = PushNotificationDefault.presentLocalNotification(obj2);
  });
  const subscription = DispatcherDefault.subscribe("VOICE_CHANNEL_SELECT", this.#e);
};
prototype["_terminate"] = function _terminate() {
  voiceEngine = inject.getVoiceEngine();
  if (null != voiceEngine) {
    const result = voiceEngine.setBroadcastRequestCallback(React6);
    const result1 = voiceEngine.setBroadcastFinishedCallback(React6);
    const result2 = voiceEngine.setBroadcastAnnotatedCallback(React6);
    const result3 = voiceEngine.setBroadcastBlockedCallback(React6);
    const result4 = voiceEngine.setBroadcastVisibilityChangedCallback(React6);
  }
  timeout.stop();
  timeout1.stop();
  DispatcherDefault.unsubscribe("VOICE_CHANNEL_SELECT", this.#e);
};
prototype["getApplicationNames"] = function getApplicationNames() {
  return closure_14;
};
const voiceEngineStreamingManager = new VoiceEngineStreamingManager();
let size = fn(2);
let result = size.fileFinishedImporting("modules/go_live/native/VoiceEngineStreamingManager.tsx");

export default voiceEngineStreamingManager;
