// _runtime/metro/20834__.js
import _mod20835 from "20835__.js";
import capitalize from "../20842_capitalize.js";

export default _mod20835((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
