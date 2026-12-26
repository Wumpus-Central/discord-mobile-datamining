// _runtime/metro/21212__.js
import _mod21213 from "21213__.js";
import capitalize from "../21220_capitalize.js";

export default _mod21213((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
