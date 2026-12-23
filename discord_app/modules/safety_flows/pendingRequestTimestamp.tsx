// === Module 21437: pendingRequestTimestamp ===

// Module 21437 (pendingRequestTimestamp)
import util from "util" /* 1114 */;
import _modDef3361 from "module_3361" /* 3361 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8581 */;
import size from "module_2" /* 2 */;

function SENT_TIMESTAMP_FORMATTER() {
  const time = { seconds: null, minutes: null, hours: null, yesterday: null, days: null, date: null };
  const intl = util.intl;
  time.seconds = intl.string(_modDef3361.M4NOO3);
  time.minutes = _modDef3361["9nem85"];
  time.hours = _modDef3361.sJjWRY;
  const intl2 = util.intl;
  time.yesterday = intl2.string(_modDef3361["7SxW32"]);
  time.days = _modDef3361.tVHevX;
  time.date = _modDef3361.q6jzya;
  return time;
}
const result = size.fileFinishedImporting("modules/safety_flows/pendingRequestTimestamp.tsx");

export function formatPendingRequestSentText(created_at) {
  return FamilyCenterUtils.formatLinkTimestamp(Date.parse(created_at), SENT_TIMESTAMP_FORMATTER);
}