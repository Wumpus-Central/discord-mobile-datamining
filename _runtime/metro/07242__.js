// _runtime/metro/07242__.js
import _mod7243 from "07243__.js";

export default function toPropertyKey(arg0) {
  const tmp = _mod7243(arg0, "string");
  let text = tmp;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
}
