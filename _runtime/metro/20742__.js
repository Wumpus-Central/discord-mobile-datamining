// _runtime/metro/20742__.js
import _mod20743 from "20743__.js";
import capitalize from "../20750_capitalize.js";

export default _mod20743((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
