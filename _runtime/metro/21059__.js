// _runtime/metro/21059__.js
import _mod21060 from "21060__.js";
import capitalize from "../21067_capitalize.js";

export default _mod21060((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
