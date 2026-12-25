// _runtime/metro/16505__.js
import _mod16497 from "16497__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16497(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
