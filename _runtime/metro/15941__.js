// _runtime/metro/15941__.js
import _mod15924 from "15924__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod15924(arg0, arg2);
  const tmp = new _mod15924(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
