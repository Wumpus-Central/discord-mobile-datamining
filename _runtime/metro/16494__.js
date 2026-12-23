// _runtime/metro/16494__.js
import _mod16486 from "16486__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16486(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
