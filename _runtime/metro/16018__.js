// _runtime/metro/16018__.js
import _mod16010 from "16010__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16010(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
