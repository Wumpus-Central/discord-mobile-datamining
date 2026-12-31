// _runtime/metro/16648__.js
import _mod16640 from "16640__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16640(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
