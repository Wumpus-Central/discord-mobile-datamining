// _runtime/metro/16369__.js
import _mod16361 from "16361__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16361(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
