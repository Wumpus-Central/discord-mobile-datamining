// _runtime/metro/16056__.js
import _mod16039 from "16039__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16039(arg0, arg2);
  const tmp = new _mod16039(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
