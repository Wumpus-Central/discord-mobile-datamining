// _runtime/metro/16514__.js
import _mod16497 from "16497__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16497(arg0, arg2);
  const tmp = new _mod16497(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
