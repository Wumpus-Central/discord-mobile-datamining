// === Module 16190: getApplicationIdForActivity ===

// Module 16190 (getApplicationIdForActivity)
import Constants from "Constants" /* 2153 */;
import isStreamingDefault from "isStreaming" /* 9094 */;
import isListeningOnSpotifyDefault from "isListeningOnSpotify" /* 10845 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 15368 */;
import TwitchApplicationRecord from "TwitchApplicationRecord" /* 16191 */;
import XboxApplicationRecord from "XboxApplicationRecord" /* 16192 */;
import isOnXboxDefault from "isOnXbox" /* 16193 */;
import size from "module_2" /* 2 */;

const SpotifyApplication = SpotifyApplicationRecord.SpotifyApplication;
let closure_3 = TwitchApplicationRecord.TWITCH_APPLICATION_ID_PREFIX;
let closure_4 = XboxApplicationRecord.XBOX_APPLICATION_ID_PREFIX;
let closure_5 = Constants.XBOX_ACTIVITY_APPLICATION_ID;
const result = size.fileFinishedImporting("modules/now_playing/getApplicationIdForActivity.tsx");

export default function getApplicationIdForActivity(party) {
  if (isListeningOnSpotifyDefault(party)) {
    if (null != party.party) {
      if (null != party.party.id) {
        let id = SpotifyApplication.id;
      }
      return id;
    }
  }
  if (isStreamingDefault(party)) {
    if (null != party.url) {
      id = closure_3 + party.url;
    }
  }
  if (null != party.application_id) {
    if (party.application_id !== closure_5) {
      id = party.application_id;
    }
  }
  id = null;
  if (isOnXboxDefault(party)) {
    id = closure_4 + party.name;
  }
};