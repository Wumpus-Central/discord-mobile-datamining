// === Module 1465: ? ===

// Module 1465
import _mod1302 from "module_1302" /* 1302 */;


export default function hasToStringTagShams() {
  let toStringTag = _mod1302();
  if (toStringTag) {
    const _Symbol = Symbol;
    toStringTag = Symbol.toStringTag;
  }
  return toStringTag;
};