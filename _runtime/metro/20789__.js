// _runtime/metro/20789__.js
import _mod20790 from "20790__.js";
import capitalize from "../20797_capitalize.js";

export default _mod20790((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
