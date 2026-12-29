// _runtime/metro/21240__.js
import _mod21241 from "21241__.js";
import capitalize from "../21248_capitalize.js";

export default _mod21241((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
