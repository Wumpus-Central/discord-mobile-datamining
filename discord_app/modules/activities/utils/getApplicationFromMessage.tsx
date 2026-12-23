// === Module 15358: getApplicationFromMessage ===

// Module 15358 (getApplicationFromMessage)
import ApplicationRecord from "ApplicationRecord" /* 2151 */;

const SpotifyApplication = fn(15355).SpotifyApplication;
const isSpotifyParty = fn(7947).isSpotifyParty;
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