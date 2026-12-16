// _runtime/metro/16140__.js
import _mod16132 from "16132__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16132(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
