// _runtime/metro/15790__.js
import _mod15782 from "15782__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod15782(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
