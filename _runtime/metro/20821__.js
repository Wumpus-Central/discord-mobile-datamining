// _runtime/metro/20821__.js
import _mod20822 from "20822__.js";
import capitalize from "../20829_capitalize.js";

export default _mod20822((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
