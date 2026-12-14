// _runtime/metro/20855__.js
import _mod20856 from "20856__.js";
import capitalize from "../20863_capitalize.js";

export default _mod20856((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
