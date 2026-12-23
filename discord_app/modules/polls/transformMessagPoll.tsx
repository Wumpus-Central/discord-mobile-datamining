// === Module 6717: transformMessagPoll ===

// Module 6717 (transformMessagPoll)
import _modDef2178 from "module_2178" /* 2178 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/transformMessagPoll.tsx");

export default function transformMessagePoll(expiry) {
  const obj = {};
  const merged = Object.assign(expiry);
  obj.expiry = _modDef2178(expiry.expiry);
  return obj;
};