// _runtime/metro/21066__.js
import _mod21067 from "21067__.js";
import capitalize from "../21074_capitalize.js";

export default _mod21067((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
