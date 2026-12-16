// _runtime/metro/16150__.js
import _mod16133 from "16133__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16133(arg0, arg2);
  const tmp = new _mod16133(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
