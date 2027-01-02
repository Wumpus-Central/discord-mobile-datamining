// === Module 11557: VoiceMessagesUIStore ===

// Module 11557 (VoiceMessagesUIStore)
import ReactBatchUpdates from "ReactBatchUpdates" /* 1266 */;
import _mod1662 from "module_1662" /* 1662 */;
import spring_spring from "spring/spring" /* 5937 */;
import springPresets from "springPresets" /* 5943 */;
import VoiceMessageConstants from "VoiceMessageConstants" /* 11493 */;
import module_560 from "module_560" /* 560 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

({ VoiceMessageAnimationState: c2, WAVEFORM_WAVE_MAX_VALUE: c3 } = VoiceMessageConstants);
let obj = module_560.create(() => {
  obj = { voiceMessageAnimationState: null, recordingStatus: null, recordingId: null, currWaveHeight: "Set", showRecordingOverlay: "t", startTimeMillis: 0, waveform: false, waveformVersion: "format", showVoiceMessagesTooltip: "(function CameraPreviewTsx1(){let[closeFunc,scheduleOnRN]=this.__closure;if(closeFunc!=null){scheduleOnRN(closeFunc);}})", savedVoiceMessageUploadData: "(function CameraPreviewTsx2(){let[withTiming,marginTopState,TIMING_CONFIG,marginBottomState]=this.__closure;return{marginTop:withTiming(marginTopState,TIMING_CONFIG),marginBottom:withTiming(marginBottomState,TIMING_CONFIG)};})", isVoiceMessageButtonMounted: "(function getSpringAnimationConfig_PictureInPictureTsx1(velocity){return{mass:0.2,damping:7.5,stiffness:100,overshootClamping:true,velocity:velocity};})", isUsingHoldGesture: "(function PictureInPictureTsx2(){let[workletInsetsTop,withSpring,workletInsetsBottom,getSpringAnimationConfig]=this.__closure;return{marginTop:workletInsetsTop,marginBottom:withSpring(workletInsetsBottom,getSpringAnimationConfig())};})" };
  items = [, ];
  ({ SENDING: arr[0], SENDING: arr[1] } = React2);
  obj.voiceMessageAnimationState = _mod1662.makeMutable(items);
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
    obj = waveformVersion(5937);
    const result = arg0 / closure_3;
    const result1 = currWaveHeight.set(obj.withSpring(result, waveformVersion(5943).Reanimated3DefaultSpringConfig));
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
    state.setState({ waveform: [], waveformVersion: 0, showRecordingOverlay: false, startTimeMillis: "exports", savedVoiceMessageUploadData: "accessibilityLabel" });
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