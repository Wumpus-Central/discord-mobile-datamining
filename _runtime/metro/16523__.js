// _runtime/metro/16523__.js
import _mod16506 from "16506__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16506(arg0, arg2);
  const tmp = new _mod16506(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
