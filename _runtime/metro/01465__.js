// === Module 1465: ? ===

// Module 1465
import _mod1303 from "module_1303" /* 1303 */;


export default function hasToStringTagShams() {
  let toStringTag = _mod1303();
  if (toStringTag) {
    const _Symbol = Symbol;
    toStringTag = Symbol.toStringTag;
  }
  return toStringTag;
};