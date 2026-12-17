// _runtime/metro/16181__.js
import _mod16173 from "16173__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16173(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
