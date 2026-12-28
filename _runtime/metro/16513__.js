// _runtime/metro/16513__.js
import _mod16505 from "16505__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16505(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
