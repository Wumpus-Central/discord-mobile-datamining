// _runtime/metro/15529__.js
import _mod15512 from "15512__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod15512(arg0, arg2);
  const tmp = new _mod15512(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
