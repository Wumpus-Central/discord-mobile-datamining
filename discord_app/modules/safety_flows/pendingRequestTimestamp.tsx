// === Module 20436: pendingRequestTimestamp ===

// Module 20436 (pendingRequestTimestamp)
import util from "util" /* 1112 */;
import _modDef3176 from "module_3176" /* 3176 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8220 */;
import size from "module_2" /* 2 */;

function SENT_TIMESTAMP_FORMATTER() {
  const time = { seconds: null, minutes: null, hours: null, yesterday: null, days: null, date: null };
  const intl = util.intl;
  time.seconds = intl.string(_modDef3176.M4NOO3);
  time.minutes = _modDef3176["9nem85"];
  time.hours = _modDef3176.sJjWRY;
  const intl2 = util.intl;
  time.yesterday = intl2.string(_modDef3176["7SxW32"]);
  time.days = _modDef3176.tVHevX;
  time.date = _modDef3176.q6jzya;
  return time;
}
const result = size.fileFinishedImporting("modules/safety_flows/pendingRequestTimestamp.tsx");

export function formatPendingRequestSentText(created_at) {
  return FamilyCenterUtils.formatLinkTimestamp(Date.parse(created_at), SENT_TIMESTAMP_FORMATTER);
}