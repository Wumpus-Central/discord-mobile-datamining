// _runtime/metro/16672__.js
import _mod16655 from "16655__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16655(arg0, arg2);
  const tmp = new _mod16655(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
