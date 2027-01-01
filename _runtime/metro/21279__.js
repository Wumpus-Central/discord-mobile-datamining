// _runtime/metro/21279__.js
import _mod21280 from "21280__.js";
import capitalize from "../21287_capitalize.js";

export default _mod21280((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
