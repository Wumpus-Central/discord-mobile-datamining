// === Module 1466: ? ===

// Module 1466
import _mod1303 from "module_1303" /* 1303 */;


export default function hasToStringTagShams() {
  let toStringTag = _mod1303();
  if (toStringTag) {
    const _Symbol = Symbol;
    toStringTag = Symbol.toStringTag;
  }
  return toStringTag;
};