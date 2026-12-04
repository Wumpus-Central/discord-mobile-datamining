// _runtime/metro/15801__.js
import _mod15784 from "15784__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod15784(arg0, arg2);
  const tmp = new _mod15784(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
