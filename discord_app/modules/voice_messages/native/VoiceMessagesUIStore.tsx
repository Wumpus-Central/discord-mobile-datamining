// === Module 13212: VoiceMessagesUIStore ===

// Module 13212 (VoiceMessagesUIStore)
import ReactBatchUpdates from "ReactBatchUpdates" /* 1266 */;
import _mod1661 from "module_1661" /* 1661 */;
import spring_spring from "spring/spring" /* 5866 */;
import springPresets from "springPresets" /* 5872 */;
import VoiceMessageConstants from "VoiceMessageConstants" /* 13213 */;
import module_560 from "module_560" /* 560 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

({ VoiceMessageAnimationState: c2, WAVEFORM_WAVE_MAX_VALUE: c3 } = VoiceMessageConstants);
let obj = module_560.create(() => {
  obj = { voiceMessageAnimationState: null, recordingStatus: null, recordingId: null, currWaveHeight: "formatToPlainString", showRecordingOverlay: "t", startTimeMillis: 0, waveform: false, waveformVersion: "String", showVoiceMessagesTooltip: "(function ChannelCallModalTsx1(){let[width]=this.__closure;return[0,-width];})", savedVoiceMessageUploadData: "(function ChannelCallModalTsx2(){let[scheduleOnRN,dismissKeyboard]=this.__closure;scheduleOnRN(dismissKeyboard);})", isVoiceMessageButtonMounted: "(function ChannelCallModalTsx3(){let[voiceChatDrawerStoreState]=this.__closure;return voiceChatDrawerStoreState;})", isUsingHoldGesture: "(function ChannelCallModalTsx4(){let[translateX,width]=this.__closure;translateX.set(-width);})" };
  items = [, ];
  ({ SENDING: arr[0], SENDING: arr[1] } = React2);
  obj.voiceMessageAnimationState = _mod1661.makeMutable(items);
  obj.waveform = [];
  return obj;
});
let result = size.fileFinishedImporting("modules/voice_messages/native/VoiceMessagesUIStore.tsx");

export const VoiceMessageRecordingStatus = { REQUESTED: 0, [0]: "REQUESTED", STARTED: 1, [1]: "STARTED" };
export const useVoiceMessagesUIStore = obj;
export function setShowRecordingOverlay(showRecordingOverlay) {
  _require = showRecordingOverlay;
  require("ReactBatchUpdates").batchUpdates(() => {
    obj = { showRecordingOverlay };
    obj.setState(obj);
  });
}
export function setVoiceMessageRecordingState(recordingStatus) {
  _require = recordingStatus;
  require("ReactBatchUpdates").batchUpdates(() => {
    obj = { recordingStatus };
    obj.setState(obj);
  });
}
export function setVoiceMessageRecordingId(recordingId) {
  _require = recordingId;
  require("ReactBatchUpdates").batchUpdates(() => {
    obj = { recordingId };
    obj.setState(obj);
  });
}
export function setVoiceMessageStartTimeMillis(startTimeMillis) {
  _require = startTimeMillis;
  require("ReactBatchUpdates").batchUpdates(() => {
    obj = { startTimeMillis };
    obj.setState(obj);
  });
}
export function setVoiceMessageAnimationState(arg0) {
  _require = arg0;
  require("ReactBatchUpdates").batchUpdates(() => {
    obj = {};
    const merged = Object.assign(closure_0);
    obj.setState(obj);
  });
}
export function addVoiceMessageWave(arg0) {
  const waveform = obj.getState().waveform;
  const waveformVersion = obj.getState().waveformVersion;
  const currWaveHeight = obj.getState().currWaveHeight;
  if (null != currWaveHeight) {
    obj = waveformVersion(5866);
    const result = arg0 / closure_3;
    const result1 = currWaveHeight.set(obj.withSpring(result, waveformVersion(5872).Reanimated3DefaultSpringConfig));
  }
  items = [arg0, waveformVersion];
  waveform.push(items);
  waveformVersion(1266).batchUpdates(() => {
    obj = { waveformVersion: waveformVersion + 1 };
    obj.setState(obj);
  });
  const obj2 = waveformVersion(1266);
}
export function showVoiceMessagesTooltip() {
  ReactBatchUpdates.batchUpdates(() => {
    state.setState({ showVoiceMessagesTooltip: true });
  });
}
export function hideVoiceMessagesTooltip() {
  ReactBatchUpdates.batchUpdates(() => {
    state.setState({ showVoiceMessagesTooltip: false });
  });
}
export function resetVoiceMessageState() {
  obj = ReactBatchUpdates;
  obj.batchUpdates(() => {
    state.setState({ waveform: [], waveformVersion: 0, showRecordingOverlay: false, startTimeMillis: "fileFinishedImporting", savedVoiceMessageUploadData: "accessible" });
  });
  const currWaveHeight = obj.getState().currWaveHeight;
  if (null != currWaveHeight) {
    const result = currWaveHeight.set(spring_spring.withSpring(0, springPresets.Reanimated3DefaultSpringConfig));
    const tmpResult = spring_spring;
  }
}
export function setSavedVoiceMessageUploadData(savedVoiceMessageUploadData) {
  _require = savedVoiceMessageUploadData;
  require("ReactBatchUpdates").batchUpdates(() => {
    obj = { savedVoiceMessageUploadData };
    obj.setState(obj);
  });
}
export function setIsVoiceMessageButtonMounted(isVoiceMessageButtonMounted) {
  _require = isVoiceMessageButtonMounted;
  require("ReactBatchUpdates").batchUpdates(() => {
    obj = { isVoiceMessageButtonMounted };
    obj.setState(obj);
  });
}
export function setIsUsingHoldGesture(isUsingHoldGesture) {
  _require = isUsingHoldGesture;
  require("ReactBatchUpdates").batchUpdates(() => {
    obj = { isUsingHoldGesture };
    obj.setState(obj);
  });
}