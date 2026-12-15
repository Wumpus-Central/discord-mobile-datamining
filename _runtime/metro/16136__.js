// _runtime/metro/16136__.js
import _mod16119 from "16119__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16119(arg0, arg2);
  const tmp = new _mod16119(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
