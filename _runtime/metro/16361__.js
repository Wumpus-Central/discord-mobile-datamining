// _runtime/metro/16361__.js
import _mod16353 from "16353__.js";

export default (str, arg1) => {
  str = str.trim();
  const tmpResult = _mod16353(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
