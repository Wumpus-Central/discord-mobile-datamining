// _runtime/metro/20758__.js
import _mod20759 from "20759__.js";
import capitalize from "../20766_capitalize.js";

export default _mod20759((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
