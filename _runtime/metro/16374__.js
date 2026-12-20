// _runtime/metro/16374__.js
import _mod16357 from "16357__.js";

export default (arg0, arg1, arg2) => {
  const obj = new _mod16357(arg0, arg2);
  const tmp = new _mod16357(arg1, arg2);
  return obj.compare(tmp) || obj.compareBuild(tmp);
};
