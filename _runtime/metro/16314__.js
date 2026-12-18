// _runtime/metro/16314__.js
import _mod16297 from "16297__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16297(arg0, arg2);
  const tmp = new _mod16297(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
