// === Module 21078: pendingRequestTimestamp ===

// Module 21078 (pendingRequestTimestamp)
import util from "util" /* 1113 */;
import _modDef3247 from "module_3247" /* 3247 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8410 */;
import size from "module_2" /* 2 */;

function SENT_TIMESTAMP_FORMATTER() {
  const time = { seconds: null, minutes: null, hours: null, yesterday: null, days: null, date: null };
  const intl = util.intl;
  time.seconds = intl.string(_modDef3247.M4NOO3);
  time.minutes = _modDef3247["9nem85"];
  time.hours = _modDef3247.sJjWRY;
  const intl2 = util.intl;
  time.yesterday = intl2.string(_modDef3247["7SxW32"]);
  time.days = _modDef3247.tVHevX;
  time.date = _modDef3247.q6jzya;
  return time;
}
const result = size.fileFinishedImporting("modules/safety_flows/pendingRequestTimestamp.tsx");

export function formatPendingRequestSentText(created_at) {
  return FamilyCenterUtils.formatLinkTimestamp(Date.parse(created_at), SENT_TIMESTAMP_FORMATTER);
}