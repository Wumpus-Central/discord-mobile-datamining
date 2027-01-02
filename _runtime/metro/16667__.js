// _runtime/metro/16667__.js
import _mod16659 from "16659__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16659(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
