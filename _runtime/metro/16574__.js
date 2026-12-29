// _runtime/metro/16574__.js
import _mod16557 from "16557__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16557(arg0, arg2);
  const tmp = new _mod16557(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
