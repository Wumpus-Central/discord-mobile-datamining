// _runtime/metro/15667__.js
import _mod15659 from "15659__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod15659(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
