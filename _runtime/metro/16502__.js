// _runtime/metro/16502__.js
import _mod16485 from "16485__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16485(arg0, arg2);
  const tmp = new _mod16485(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
