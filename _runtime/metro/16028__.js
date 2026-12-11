// _runtime/metro/16028__.js
import _mod16011 from "16011__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16011(arg0, arg2);
  const tmp = new _mod16011(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
