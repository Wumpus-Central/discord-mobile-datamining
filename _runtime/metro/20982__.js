// _runtime/metro/20982__.js
import _mod20983 from "20983__.js";
import capitalize from "../20990_capitalize.js";

export default _mod20983((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
