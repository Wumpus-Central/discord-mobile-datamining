// _runtime/metro/16515__.js
import _mod16498 from "16498__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16498(arg0, arg2);
  const tmp = new _mod16498(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
