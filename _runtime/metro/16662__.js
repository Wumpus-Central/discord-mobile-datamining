// _runtime/metro/16662__.js
import _mod16654 from "16654__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16654(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
