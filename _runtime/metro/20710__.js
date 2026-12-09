// _runtime/metro/20710__.js
import _mod20711 from "20711__.js";
import capitalize from "../20718_capitalize.js";

export default _mod20711((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
