// _runtime/metro/01463__.js
import _mod1301 from "01301__.js";

export default function hasToStringTagShams() {
  let toStringTag = _mod1301();
  if (toStringTag) {
    const _Symbol = Symbol;
    toStringTag = Symbol.toStringTag;
  }
  return toStringTag;
}
