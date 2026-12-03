// _runtime/metro/07150__.js
import _mod7151 from "07151__.js";

export default function toPropertyKey(arg0) {
  const tmp = _mod7151(arg0, "string");
  let text = tmp;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
}
