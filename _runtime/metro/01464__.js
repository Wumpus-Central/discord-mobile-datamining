// === Module 1464: ? ===

// Module 1464
import _mod1301 from "module_1301" /* 1301 */;


export default function hasToStringTagShams() {
  let toStringTag = _mod1301();
  if (toStringTag) {
    const _Symbol = Symbol;
    toStringTag = Symbol.toStringTag;
  }
  return toStringTag;
};