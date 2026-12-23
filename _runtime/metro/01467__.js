// === Module 1467: ? ===

// Module 1467
import _mod1304 from "module_1304" /* 1304 */;


export default function hasToStringTagShams() {
  let toStringTag = _mod1304();
  if (toStringTag) {
    const _Symbol = Symbol;
    toStringTag = Symbol.toStringTag;
  }
  return toStringTag;
};