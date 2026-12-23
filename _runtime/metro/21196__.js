// _runtime/metro/21196__.js
import _mod21197 from "21197__.js";
import capitalize from "../21204_capitalize.js";

export default _mod21197((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
