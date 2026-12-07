// _runtime/metro/15928__.js
import _mod15911 from "15911__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod15911(arg0, arg2);
  const tmp = new _mod15911(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
