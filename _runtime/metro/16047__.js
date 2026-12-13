// _runtime/metro/16047__.js
import _mod16039 from "16039__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16039(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
