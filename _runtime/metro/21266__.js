// _runtime/metro/21266__.js
import _mod21267 from "21267__.js";
import capitalize from "../21274_capitalize.js";

export default _mod21267((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
