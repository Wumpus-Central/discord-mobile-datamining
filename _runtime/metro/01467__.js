// _runtime/metro/01467__.js
import _mod1304 from "01304__.js";

export default function hasToStringTagShams() {
  let toStringTag = _mod1304();
  if (toStringTag) {
    const _Symbol = Symbol;
    toStringTag = Symbol.toStringTag;
  }
  return toStringTag;
}
