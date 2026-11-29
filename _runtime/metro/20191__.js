// _runtime/metro/20191__.js
import _mod20192 from "20192__.js";
import capitalize from "../20199_capitalize.js";

export default _mod20192((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
