// === Module 21001: pendingRequestTimestamp ===

// Module 21001 (pendingRequestTimestamp)
import util from "util" /* 1113 */;
import _modDef3245 from "module_3245" /* 3245 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8400 */;
import size from "module_2" /* 2 */;

function SENT_TIMESTAMP_FORMATTER() {
  const time = { seconds: null, minutes: null, hours: null, yesterday: null, days: null, date: null };
  const intl = util.intl;
  time.seconds = intl.string(_modDef3245.M4NOO3);
  time.minutes = _modDef3245["9nem85"];
  time.hours = _modDef3245.sJjWRY;
  const intl2 = util.intl;
  time.yesterday = intl2.string(_modDef3245["7SxW32"]);
  time.days = _modDef3245.tVHevX;
  time.date = _modDef3245.q6jzya;
  return time;
}
const result = size.fileFinishedImporting("modules/safety_flows/pendingRequestTimestamp.tsx");

export function formatPendingRequestSentText(created_at) {
  return FamilyCenterUtils.formatLinkTimestamp(Date.parse(created_at), SENT_TIMESTAMP_FORMATTER);
}