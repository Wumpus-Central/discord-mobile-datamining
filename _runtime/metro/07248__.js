// _runtime/metro/07248__.js
import _mod7249 from "07249__.js";

export default function toPropertyKey(arg0) {
  const tmp = _mod7249(arg0, "string");
  let text = tmp;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
}
