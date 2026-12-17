// _runtime/metro/01466__.js
import _mod1303 from "01303__.js";

export default function hasToStringTagShams() {
  let toStringTag = _mod1303();
  if (toStringTag) {
    const _Symbol = Symbol;
    toStringTag = Symbol.toStringTag;
  }
  return toStringTag;
}
