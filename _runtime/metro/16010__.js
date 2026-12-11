// _runtime/metro/16010__.js
import _mod15993 from "15993__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod15993(arg0, arg2);
  const tmp = new _mod15993(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
