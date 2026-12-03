// _runtime/metro/15722__.js
import _mod15714 from "15714__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod15714(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
