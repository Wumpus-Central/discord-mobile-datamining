// _runtime/metro/16492__.js
import _mod16484 from "16484__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16484(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
