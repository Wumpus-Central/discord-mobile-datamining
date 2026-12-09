// _runtime/metro/15958__.js
import _mod15950 from "15950__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod15950(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
