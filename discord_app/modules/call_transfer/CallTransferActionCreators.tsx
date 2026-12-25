// === Module 19266: CallTransferActionCreators ===

// Module 19266 (CallTransferActionCreators)
import initializeDefault from "initialize" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import AudioActionCreatorsDefault from "AudioActionCreators" /* 5752 */;
import CallTransferTypes from "CallTransferTypes" /* 12145 */;
import CallTransferSession from "CallTransferSession" /* 12148 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import MediaEngineStore from "MediaEngineStore" /* 2140 */;

require = fn;
const MediaEngineContextTypes = fn(5602).MediaEngineContextTypes;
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
export function queryRemoteDeviceInfo(c1) {
  const obj = { type: CallTransferTypes.CallTransferCommandTypes.DEVICE_INFO_QUERY };
  const sessionId = AuthenticationStore.getSessionId();
  if (null != sessionId) {
    const action = { type: "REMOTE_COMMAND", sessionId: importDefault, payload: null };
    const obj3 = {};
    const merged = Object.assign(obj);
    obj3.from_session_id = sessionId;
    action.payload = obj3;
    DispatcherDefault.dispatch(action);
  }
}
export function sendRemoteDeviceInfo(sessionId, value, arg2) {
  const obj = { type: CallTransferTypes.CallTransferCommandTypes.DEVICE_INFO_STATE, platform, form_factor: formFactor, name, remote_controls: remoteControls, mic_unavailable: micUnavailable };
  ({ platform, formFactor, name } = value);
  ({ remoteControls, micUnavailable } = arg2);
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
export function setRemoteVoiceState(c1, arg1) {
  const obj = { type: CallTransferTypes.CallTransferCommandTypes.VOICE_STATE_UPDATE, self_mute: selfMute, self_deaf: selfDeaf };
  ({ selfMute, selfDeaf } = arg1);
  const sessionId = AuthenticationStore.getSessionId();
  if (null != sessionId) {
    const action = { type: "REMOTE_COMMAND", sessionId: importDefault, payload: null };
    const obj3 = {};
    const merged = Object.assign(obj);
    obj3.from_session_id = sessionId;
    action.payload = obj3;
    DispatcherDefault.dispatch(action);
  }
}
export function disconnectRemoteCall(c1) {
  const obj = { type: CallTransferTypes.CallTransferCommandTypes.DISCONNECT };
  const sessionId = AuthenticationStore.getSessionId();
  if (null != sessionId) {
    const action = { type: "REMOTE_COMMAND", sessionId: importDefault, payload: null };
    const obj3 = {};
    const merged = Object.assign(obj);
    obj3.from_session_id = sessionId;
    action.payload = obj3;
    DispatcherDefault.dispatch(action);
  }
}
export function playRemoteSoundboardSound(sessionId, arg1) {
  const obj = { type: CallTransferTypes.CallTransferCommandTypes.SOUNDBOARD_PLAY, guild_id: guildId, sound_id: soundId };
  ({ guildId, soundId } = arg1);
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