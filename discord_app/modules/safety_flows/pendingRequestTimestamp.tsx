// === Module 21303: pendingRequestTimestamp ===

// Module 21303 (pendingRequestTimestamp)
import util from "util" /* 1114 */;
import _modDef3320 from "module_3320" /* 3320 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8496 */;
import size from "module_2" /* 2 */;

function SENT_TIMESTAMP_FORMATTER() {
  const time = { seconds: null, minutes: null, hours: null, yesterday: null, days: null, date: null };
  const intl = util.intl;
  time.seconds = intl.string(_modDef3320.M4NOO3);
  time.minutes = _modDef3320["9nem85"];
  time.hours = _modDef3320.sJjWRY;
  const intl2 = util.intl;
  time.yesterday = intl2.string(_modDef3320["7SxW32"]);
  time.days = _modDef3320.tVHevX;
  time.date = _modDef3320.q6jzya;
  return time;
}
const result = size.fileFinishedImporting("modules/safety_flows/pendingRequestTimestamp.tsx");

export function formatPendingRequestSentText(created_at) {
  return FamilyCenterUtils.formatLinkTimestamp(Date.parse(created_at), SENT_TIMESTAMP_FORMATTER);
}