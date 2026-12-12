// discord_app/modules/call_transfer/CallTransferActionCreators.tsx
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import AudioActionCreatorsDefault from "../../actions/AudioActionCreators.tsx";
import CallTransferSession from "CallTransferSession.tsx";
import CallTransferTypes from "CallTransferTypes.tsx";
import AuthenticationStore from "../../stores/AuthenticationStore.tsx";
import MediaEngineStore from "../../stores/MediaEngineStore.tsx";

require = fn;
const MediaEngineContextTypes = fn(5451).MediaEngineContextTypes;
const size = fn(2);
const result = size.fileFinishedImporting("modules/call_transfer/CallTransferActionCreators.tsx");

export function sendRemoteWatchedStream(sessionId, stream_key) {
  const obj = { type: CallTransferTypes.CallTransferCommandTypes.WATCHED_STREAM_STATE, stream_key };
  sessionId = AuthenticationStore.getSessionId();
  if (null != sessionId) {
    const action = { type: "REMOTE_COMMAND", sessionId, payload: null };
    const obj3 = {};
    const merged = Object.assign(obj);
    obj3.from_session_id = sessionId;
    action.payload = obj3;
    DispatcherDefault.dispatch(action);
  }
}
export function queryRemoteDeviceInfo(sessionId) {
  const obj = { type: CallTransferTypes.CallTransferCommandTypes.DEVICE_INFO_QUERY };
  sessionId = AuthenticationStore.getSessionId();
  if (null != sessionId) {
    const action = { type: "REMOTE_COMMAND", sessionId, payload: null };
    const obj3 = {};
    const merged = Object.assign(obj);
    obj3.from_session_id = sessionId;
    action.payload = obj3;
    DispatcherDefault.dispatch(action);
  }
}
export function sendRemoteDeviceInfo(sessionId, value, remote_controls) {
  const obj = {
    type: CallTransferTypes.CallTransferCommandTypes.DEVICE_INFO_STATE,
    platform,
    form_factor: formFactor,
    name,
    remote_controls,
  };
  ({ platform, formFactor, name } = value);
  sessionId = AuthenticationStore.getSessionId();
  if (null != sessionId) {
    const action = { type: "REMOTE_COMMAND", sessionId, payload: null };
    const obj3 = {};
    const merged = Object.assign(obj);
    obj3.from_session_id = sessionId;
    action.payload = obj3;
    DispatcherDefault.dispatch(action);
  }
}
export function setRemoteVoiceState(sessionId, arg1) {
  const obj = {
    type: CallTransferTypes.CallTransferCommandTypes.VOICE_STATE_UPDATE,
    self_mute: selfMute,
    self_deaf: selfDeaf,
  };
  ({ selfMute, selfDeaf } = arg1);
  sessionId = AuthenticationStore.getSessionId();
  if (null != sessionId) {
    const action = { type: "REMOTE_COMMAND", sessionId, payload: null };
    const obj3 = {};
    const merged = Object.assign(obj);
    obj3.from_session_id = sessionId;
    action.payload = obj3;
    DispatcherDefault.dispatch(action);
  }
}
export function disconnectRemoteCall(sessionId) {
  const obj = { type: CallTransferTypes.CallTransferCommandTypes.DISCONNECT };
  sessionId = AuthenticationStore.getSessionId();
  if (null != sessionId) {
    const action = { type: "REMOTE_COMMAND", sessionId, payload: null };
    const obj3 = {};
    const merged = Object.assign(obj);
    obj3.from_session_id = sessionId;
    action.payload = obj3;
    DispatcherDefault.dispatch(action);
  }
}
export function carryOverOtherDeviceCallState(channelId) {
  const otherDeviceCall = CallTransferSession.getOtherDeviceCall(channelId);
  if (null != otherDeviceCall) {
    ({ selfDeaf: require, selfMute: importDefault } = otherDeviceCall);
    const Emitter = initializeDefault.Emitter;
    Emitter.batched(() => {
      let tmp = require;
      if (require !== MediaEngineStore.isSelfDeaf()) {
        AudioActionCreatorsDefault.toggleSelfDeaf({ syncRemote: false, location: "carryOverCallState" });
      }
      if (!tmp) {
        tmp = closure_1_1 === MediaEngineStore.getSettings().mute;
      }
      if (!tmp) {
        AudioActionCreatorsDefault.setSelfMute(MediaEngineContextTypes.DEFAULT, closure_1_1, false);
      }
    });
    let obj2 = { type: "CALL_TRANSFER_WATCHED_STREAM_REQUESTED", sessionId: otherDeviceCall.sessionId, channelId };
    DispatcherDefault.dispatch(obj2);
    let obj3 = { type: CallTransferTypes.CallTransferCommandTypes.WATCHED_STREAM_QUERY };
    const sessionId = AuthenticationStore.getSessionId();
    if (null != sessionId) {
      const action = { type: "REMOTE_COMMAND", sessionId: otherDeviceCall.sessionId, payload: null };
      const obj4 = {};
      const merged = Object.assign(obj3);
      obj4.from_session_id = sessionId;
      action.payload = obj4;
      DispatcherDefault.dispatch(action);
      const tmp8Result = DispatcherDefault;
    }
  }
}
