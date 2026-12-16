// === Module 6622: transformMessagPoll ===

// Module 6622 (transformMessagPoll)
import _modDef2176 from "module_2176" /* 2176 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/transformMessagPoll.tsx");

export default function transformMessagePoll(expiry) {
  const obj = {};
  const merged = Object.assign(expiry);
  obj.expiry = _modDef2176(expiry.expiry);
  return obj;
};