// _runtime/metro/16627__.js
import _mod16619 from "16619__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16619(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
