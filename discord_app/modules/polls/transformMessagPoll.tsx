// === Module 6459: transformMessagPoll ===

// Module 6459 (transformMessagPoll)
import _modDef2172 from "module_2172" /* 2172 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/transformMessagPoll.tsx");

export default function transformMessagePoll(expiry) {
  const obj = {};
  const merged = Object.assign(expiry);
  obj.expiry = _modDef2172(expiry.expiry);
  return obj;
};