// _runtime/metro/16152__.js
import _mod16135 from "16135__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16135(arg0, arg2);
  const tmp = new _mod16135(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
