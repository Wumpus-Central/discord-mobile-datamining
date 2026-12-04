// _runtime/metro/07215__.js
import _mod7216 from "07216__.js";

export default function toPropertyKey(arg0) {
  const tmp = _mod7216(arg0, "string");
  let text = tmp;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
}
