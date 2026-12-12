// _runtime/metro/16046__.js
import _mod16038 from "16038__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16038(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
