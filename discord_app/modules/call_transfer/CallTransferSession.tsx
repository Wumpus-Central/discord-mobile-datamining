// discord_app/modules/call_transfer/CallTransferSession.tsx
import GameConsoleStore from "../game_console/GameConsoleStore.tsx";
import AuthenticationStore from "../../stores/AuthenticationStore.tsx";
import ChannelStore from "../../stores/ChannelStore.tsx";
import RTCConnectionStore from "../../stores/RTCConnectionStore.tsx";
import SessionsStore from "../../stores/SessionsStore.tsx";
import VoiceStateStore from "../../stores/VoiceStateStore.tsx";

const require = globalThis.__r;

const require = fn;
function getOtherDeviceCall(channelId) {
  if (null != RTCConnectionStore.getChannelId()) {
    return null;
  } else if (null != GameConsoleStore.getAwaitingRemoteSessionInfo()) {
    return null;
  } else {
    items = [AuthenticationStore.getSessionId(), GameConsoleStore.getRemoteSessionId()];
    const voiceStatesForUserBySession = VoiceStateStore.getVoiceStatesForUserBySession(AuthenticationStore.getId());
    for (const key10005 in voiceStatesForUserBySession) {
      let tmp10 = voiceStatesForUserBySession[key10005];
      if (items.includes(key10005)) {
        continue;
      } else {
        if (null == tmp10.channelId) {
          continue;
        } else {
          let sessionById = SessionsStore.getSessionById(key10005);
          let str;
          if (sessionById != null) {
            str = sessionById.clientInfo.os;
          }
          if (str == null) {
            str = "";
          }
          if (GAME_CONSOLE_SESSIONS.has(str)) {
            continue;
          } else {
            if (null == arg0) {
              let channel = ChannelStore.getChannel(tmp10.channelId);
              if (null == channel) {
                continue;
              } else if (channel.isGuildStageVoice()) {
                continue;
              } else {
                return tmp10;
              }
              continue;
            }
            continue;
          }
          continue;
        }
        continue;
      }
      continue;
    }
    return null;
  }
}
const GAME_CONSOLE_SESSIONS = fn(7930).GAME_CONSOLE_SESSIONS;
let items = [AuthenticationStore, ChannelStore, GameConsoleStore, RTCConnectionStore, SessionsStore, VoiceStateStore];
const size = fn(2);
const result = size.fileFinishedImporting("modules/call_transfer/CallTransferSession.tsx");

export const OTHER_DEVICE_CALL_STORES = items;
export { getOtherDeviceCall };
export function useTransferableCall(location, arg1) {
  _require = arg1;
  let flag = arg2;
  if (arg2 === undefined) {
    flag = true;
  }
  items = [arg1];
  const stateFromStores = require("initialize").useStateFromStores(items, () => getOtherDeviceCall(closure_0), items);
  const CallTransferExperiment = require("CallTransferExperiment").CallTransferExperiment;
  let autoTrackExposure = null != stateFromStores;
  if (autoTrackExposure) {
    autoTrackExposure = flag;
  }
  let tmp3 = null;
  if (CallTransferExperiment.useConfig(obj2, { autoTrackExposure }).enabled) {
    tmp3 = stateFromStores;
  }
  return tmp3;
}
