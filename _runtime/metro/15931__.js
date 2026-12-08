// _runtime/metro/15931__.js
import _mod15923 from "15923__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod15923(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
