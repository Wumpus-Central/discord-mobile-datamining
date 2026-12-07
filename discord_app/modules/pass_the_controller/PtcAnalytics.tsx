// discord_app/modules/pass_the_controller/PtcAnalytics.tsx
import AnalyticsUtilsDefault from "../../utils/AnalyticsUtils.tsx";
import StreamKeyUtils from "../go_live/utils/StreamKeyUtils.tsx";
import AuthenticationStore from "../../stores/AuthenticationStore.tsx";
import StreamRTCConnectionStore from "../../stores/StreamRTCConnectionStore.tsx";

require = fn;
const AnalyticEvents = fn(1071).AnalyticEvents;
const size = fn(2);
const result = size.fileFinishedImporting("modules/pass_the_controller/PtcAnalytics.tsx");

export function ptcContext(_streamKey, guest, sessionId) {
  const decodeStreamKeyResult = StreamKeyUtils.decodeStreamKey(_streamKey);
  const rTCConnection = StreamRTCConnectionStore.getRTCConnection(_streamKey);
  const obj2 = {
    participant_type: guest,
    host_user_id: decodeStreamKeyResult.ownerId,
    guest_user_id: null,
    guild_id: null,
    channel_id: null,
    ptc_session_id: null,
    media_session_id: null,
    rtc_connection_id: null,
  };
  let id = null;
  if ("guest" === guest) {
    id = AuthenticationStore.getId();
  }
  obj2.guest_user_id = id;
  let guildId = decodeStreamKeyResult.guildId;
  if (guildId == null) {
    guildId = null;
  }
  obj2.guild_id = guildId;
  obj2.channel_id = decodeStreamKeyResult.channelId;
  let StringResult = null;
  if (null != sessionId) {
    const _String = String;
    StringResult = String(sessionId);
  }
  obj2.ptc_session_id = StringResult;
  let mediaSessionId;
  if (rTCConnection != null) {
    mediaSessionId = rTCConnection.getMediaSessionId();
  }
  if (mediaSessionId == null) {
    mediaSessionId = null;
  }
  obj2.media_session_id = mediaSessionId;
  let rTCConnectionId;
  if (rTCConnection != null) {
    rTCConnectionId = rTCConnection.getRTCConnectionId();
  }
  if (rTCConnectionId == null) {
    rTCConnectionId = null;
  }
  obj2.rtc_connection_id = rTCConnectionId;
  return obj2;
}
export function trackPtcAction(analytics, grab_resolved, arg2) {
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  const obj3 = {};
  const merged = Object.assign(analytics);
  obj3.action = grab_resolved;
  const merged1 = Object.assign(obj);
  AnalyticsUtilsDefault.track(AnalyticEvents.PASS_THE_CONTROLLER_ACTION, obj3);
}
