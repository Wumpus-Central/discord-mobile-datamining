// === Module 15040: getApplicationFromMessage ===

// Module 15040 (getApplicationFromMessage)
import ApplicationRecord from "ApplicationRecord" /* 2148 */;

const SpotifyApplication = fn(15037).SpotifyApplication;
const isSpotifyParty = fn(7843).isSpotifyParty;
const size = fn(2);
const result = size.fileFinishedImporting("modules/activities/utils/getApplicationFromMessage.tsx");

export function getApplicationFromMessage(application) {
  if (null != application.application) {
    let fromServer = ApplicationRecord.createFromServer(application.application);
  } else if (null != application.activity) {
    if (null != application.activity.party_id) {
      if (isSpotifyParty(application.activity.party_id)) {
        fromServer = SpotifyApplication;
      }
    }
  }
  return fromServer;
}