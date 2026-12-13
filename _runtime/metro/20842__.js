// _runtime/metro/20842__.js
import _mod20843 from "20843__.js";
import capitalize from "../20850_capitalize.js";

export default _mod20843((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
