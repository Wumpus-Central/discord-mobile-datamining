// _runtime/metro/16000__.js
import _mod15992 from "15992__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod15992(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
