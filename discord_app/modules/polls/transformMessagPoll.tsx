// === Module 6523: transformMessagPoll ===

// Module 6523 (transformMessagPoll)
import _modDef2173 from "module_2173" /* 2173 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/transformMessagPoll.tsx");

export default function transformMessagePoll(expiry) {
  const obj = {};
  const merged = Object.assign(expiry);
  obj.expiry = _modDef2173(expiry.expiry);
  return obj;
};