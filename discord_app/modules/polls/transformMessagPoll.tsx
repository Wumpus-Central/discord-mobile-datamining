// === Module 6777: transformMessagPoll ===

// Module 6777 (transformMessagPoll)
import _modDef2170 from "module_2170" /* 2170 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/transformMessagPoll.tsx");

export default function transformMessagePoll(expiry) {
  const obj = {};
  const merged = Object.assign(expiry);
  obj.expiry = _modDef2170(expiry.expiry);
  return obj;
};