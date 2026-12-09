// _runtime/metro/01464__.js
import _mod1302 from "01302__.js";

export default function hasToStringTagShams() {
  let toStringTag = _mod1302();
  if (toStringTag) {
    const _Symbol = Symbol;
    toStringTag = Symbol.toStringTag;
  }
  return toStringTag;
}
