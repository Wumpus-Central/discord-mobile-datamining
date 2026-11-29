// _runtime/metro/15519__.js
import _mod15511 from "15511__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod15511(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
