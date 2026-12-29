// _runtime/metro/16564__.js
import _mod16556 from "16556__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16556(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
