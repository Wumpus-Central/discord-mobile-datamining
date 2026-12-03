// discord_app/modules/errors/av_errors/AVErrorContext.tsx
import BaseConnectionEvent from "../../../../discord_common/js/packages/media-engine/index.tsx";
import sanitizeAudioDeviceHardwareIdDefault from "../../media_engine/sanitizeAudioDeviceHardwareId.tsx";
import StreamKeyUtils from "../../go_live/utils/StreamKeyUtils.tsx";
import MediaEngineStore from "../../../stores/MediaEngineStore.tsx";
import RTCConnectionStore from "../../../stores/RTCConnectionStore.tsx";
import SelectedChannelStore from "../../../stores/SelectedChannelStore.tsx";
import StreamRTCConnectionStore from "../../../stores/StreamRTCConnectionStore.tsx";

require = fn;
function getCommonErrorContext() {
  const inputDevices = MediaEngineStore.getInputDevices();
  const tmp2 = inputDevices[MediaEngineStore.getInputDeviceId(MediaEngineStore)];
  const outputDevices = MediaEngineStore.getOutputDevices();
  const tmp4 = outputDevices[MediaEngineStore.getOutputDeviceId(MediaEngineStore)];
  const videoDevices = MediaEngineStore.getVideoDevices();
  const tmp6 = videoDevices[MediaEngineStore.getVideoDeviceId(MediaEngineStore)];
  let name;
  if (tmp6 != null) {
    name = tmp6.name;
  }
  const obj = {
    videoDeviceName: name,
    audioInputDeviceName: null,
    audioInputDeviceHardwareId: null,
    audioOutputDeviceName: null,
    audioOutputDeviceHardwareId: null,
  };
  let name1;
  if (tmp2 != null) {
    name1 = tmp2.name;
  }
  obj.audioInputDeviceName = name1;
  let hardwareId;
  if (tmp2 != null) {
    hardwareId = tmp2.hardwareId;
  }
  obj.audioInputDeviceHardwareId = sanitizeAudioDeviceHardwareIdDefault(hardwareId);
  let name2;
  if (tmp4 != null) {
    name2 = tmp4.name;
  }
  obj.audioOutputDeviceName = name2;
  let hardwareId1;
  if (tmp4 != null) {
    hardwareId1 = tmp4.hardwareId;
  }
  obj.audioOutputDeviceHardwareId = sanitizeAudioDeviceHardwareIdDefault(hardwareId1);
  return obj;
}
const size = fn(2);
const result = size.fileFinishedImporting("modules/errors/av_errors/AVErrorContext.tsx");

export function getVoiceChannelErrorContext() {
  const voiceChannelId = SelectedChannelStore.getVoiceChannelId();
  const obj = { channelId: voiceChannelId, mediaSessionId: null, rtcConnectionId: null, mediaContext: null };
  const mediaSessionId = RTCConnectionStore.getMediaSessionId();
  obj.mediaSessionId = mediaSessionId;
  obj.rtcConnectionId = RTCConnectionStore.getRTCConnectionId();
  obj.mediaContext = BaseConnectionEvent.MediaEngineContextTypes.DEFAULT;
  const merged = Object.assign(getCommonErrorContext());
  return obj;
}
export function getStreamErrorContext(streamKey) {
  ({ channelId, ownerId } = StreamKeyUtils.decodeStreamKey(streamKey));
  const rTCConnection = StreamRTCConnectionStore.getRTCConnection(streamKey);
  const obj2 = {
    channelId,
    mediaSessionId: null,
    rtcConnectionId: null,
    mediaContext: null,
    streamKey: null,
    userId: null,
  };
  let mediaSessionId;
  if (rTCConnection != null) {
    mediaSessionId = rTCConnection.getMediaSessionId();
  }
  obj2.mediaSessionId = mediaSessionId;
  let rTCConnectionId;
  if (rTCConnection != null) {
    rTCConnectionId = rTCConnection.getRTCConnectionId();
  }
  obj2.rtcConnectionId = rTCConnectionId;
  obj2.mediaContext = BaseConnectionEvent.MediaEngineContextTypes.STREAM;
  obj2.streamKey = streamKey;
  obj2.userId = ownerId;
  const merged = Object.assign(getCommonErrorContext());
  return obj2;
}
export { getCommonErrorContext };
