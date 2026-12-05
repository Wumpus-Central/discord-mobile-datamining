// === Module 20827: pendingRequestTimestamp ===

// Module 20827 (pendingRequestTimestamp)
import util from "util" /* 1113 */;
import _modDef3238 from "module_3238" /* 3238 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8340 */;
import size from "module_2" /* 2 */;

function SENT_TIMESTAMP_FORMATTER() {
  const time = { seconds: null, minutes: null, hours: null, yesterday: null, days: null, date: null };
  const intl = util.intl;
  time.seconds = intl.string(_modDef3238.M4NOO3);
  time.minutes = _modDef3238["9nem85"];
  time.hours = _modDef3238.sJjWRY;
  const intl2 = util.intl;
  time.yesterday = intl2.string(_modDef3238["7SxW32"]);
  time.days = _modDef3238.tVHevX;
  time.date = _modDef3238.q6jzya;
  return time;
}
const result = size.fileFinishedImporting("modules/safety_flows/pendingRequestTimestamp.tsx");

export function formatPendingRequestSentText(created_at) {
  return FamilyCenterUtils.formatLinkTimestamp(Date.parse(created_at), SENT_TIMESTAMP_FORMATTER);
}