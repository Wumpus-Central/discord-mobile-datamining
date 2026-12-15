// _runtime/metro/16126__.js
import _mod16118 from "16118__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16118(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
