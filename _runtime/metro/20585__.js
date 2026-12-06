// _runtime/metro/20585__.js
import _mod20586 from "20586__.js";
import capitalize from "../20593_capitalize.js";

export default _mod20586((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
