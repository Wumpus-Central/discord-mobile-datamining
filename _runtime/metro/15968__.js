// _runtime/metro/15968__.js
import _mod15951 from "15951__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod15951(arg0, arg2);
  const tmp = new _mod15951(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
