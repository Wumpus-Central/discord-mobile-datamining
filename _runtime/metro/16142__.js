// _runtime/metro/16142__.js
import _mod16134 from "16134__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16134(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
